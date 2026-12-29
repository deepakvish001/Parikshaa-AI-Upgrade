import express from "express";

const app = express();
app.use(express.json());

const messages = [];

app.post("/lab/events", (req, res) => {
  messages.push(req.body);
  res.json({ kept: messages.length });
});

app.get("/support/messages", (req, res) => {
  res.json(messages);
});

app.get("/support/messages/:n", (req, res) => {
  res.json(messages[req.params.n - 1]);
});

app.listen(process.env.PORT, () => console.log("Ready for the lab"));
