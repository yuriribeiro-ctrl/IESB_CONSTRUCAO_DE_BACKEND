const express = require('express');
const router = express.Router();

function validarNumero(valor) {
  return !isNaN(valor) && valor !== null;
}

router.get('/somar', (req, res) => {
  const numA = Number(req.query.numA);
  const numB = Number(req.query.numB);

  if (!validarNumero(numA) || !validarNumero(numB)) {
    return res.status(400).json({ erro: "Parâmetros inválidos" });
  }

  const resultado = numA + numB;
  console.log(resultado); 
  res.json({ resultado });
});

router.get('/subtrair', (req, res) => {
  const numA = Number(req.query.numA);
  const numB = Number(req.query.numB);

  if (!validarNumero(numA) || !validarNumero(numB)) {
    return res.status(400).json({ erro: "Parâmetros inválidos" });
  }

  const resultado = numA - numB;
  console.log(resultado);
  res.json({ resultado });
});

router.get('/multiplicar', (req, res) => {
  const numA = Number(req.query.numA);
  const numB = Number(req.query.numB);

  if (!validarNumero(numA) || !validarNumero(numB)) {
    return res.status(400).json({ erro: "Parâmetros inválidos" });
  }

  const resultado = numA * numB;
  console.log(resultado);
  res.json({ resultado });
});

router.get('/dividir', (req, res) => {
  const numA = Number(req.query.numA);
  const numB = Number(req.query.numB);

  if (!validarNumero(numA) || !validarNumero(numB)) {
    return res.status(400).json({ erro: "Parâmetros inválidos" });
  }

  if (numB === 0) {
    return res.status(400).json({ erro: "Divisão por zero não permitida" });
  }

  const resultado = numA / numB;
  console.log(resultado);
  res.json({ resultado });
});

router.get('/quadrado', (req, res) => {
  const numA = Number(req.query.numA);

  if (!validarNumero(numA)) {
    return res.status(400).json({ erro: "Parâmetro inválido" });
  }

  const resultado = numA * numA;
  console.log(resultado);
  res.json({ resultado });
});

router.get('/raiz', (req, res) => {
  const numA = Number(req.query.numA);

  if (!validarNumero(numA)) {
    return res.status(400).json({ erro: "Parâmetro inválido" });
  }

  if (numA < 0) {
    return res.status(400).json({ erro: "Não é possível calcular raiz de número negativo" });
  }

  const resultado = Math.sqrt(numA);
  console.log(resultado);
  res.json({ resultado });
});

module.exports = router;