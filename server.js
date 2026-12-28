const express = require('express');
const { exec } = require('child_process');

const app = express();

// Deliberately unsafe: test data for code scanning. Never run this.
app.get('/calc', (req, res) => {
  res.send(String(eval(req.query.expression)));
});

app.get('/ping', (req, res) => {
  exec('ping -c 1 ' + req.query.host, (error, stdout) => res.send(stdout));
});

module.exports = app;
