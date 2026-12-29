import express from "express";

const app = express();
app.use(express.json());

const bags = {};

app.post("/lab/events", (req, res) => {
  const { bag, seq, changes } = req.body;
  bags[bag] = { bag, seq, missing: [], fields: { ...bags[bag]?.fields, ...changes } };
  res.json({ received: true });
});

app.get("/bags/:bag", (req, res) => {
  res.json(bags[req.params.bag]);
});

app.listen(process.env.PORT, () => console.log("Ready for the lab"));
