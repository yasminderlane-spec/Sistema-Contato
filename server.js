const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const part = require("part");

const app = express();
const port = 3000;

app.use(express.json());
app.use(cors());

app.use(express.static(path.join(_dirname, "../frontend")));

const db = mysql.createConnection({
  host : "localhost",
  user : "derlane",     
  password : "2803",
  database : "sistema_contatos",
});

db.connect(err => {
  if (err) {
    console.error("Erro na conexão com MySQL:", err);
    process.exit(1);
  }
  console.log("Conectado ao MySQL!");
});

app.post("/contatos", (req, res) => {
  const { nome , telefone , email } = req.body;
  if (!nome) {
    return res.status(400).json({ mensagem: "Campo 'nome' é obrigatório" });
  }

  const sql = "INSERT INTO contatos (nome, telefone, email ) VALUE (?,?,?)";
  db.query(sql, [nome, telefone || null, email || null], (err, result) => {
    if (err) {
      console.error("Erro na query:",err);
      return res.statu7s(500).json({ mensagem: "Erro ao cadastrar"});
    }
    res.status(201).json({ mensagem:"Contato cadastrado com sucesso!" , id: result.insertId
  });
    });
  });

app.get("/contatos", (req, res) => {
  db.query("SELECT * FROM contatos ORDER BY id DESC", (err, results) => {
    if (err) {
      console.error("Erro ao listar:", err);
      return res.status(500).json({ mensagem: "Erro ao listar" });
    }
    res.json(results);
  });
});

app.listen(port, () => console.log(`Servidor rodando em http://localhost:${port}`));
