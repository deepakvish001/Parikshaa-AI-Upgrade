import { readFileSync } from "node:fs";
import express from "express";

const banks = JSON.parse(readFileSync("banks.json", "utf8"));
const kept = [];

const app = express();
app.use(express.json());

// Until now all the banks shared this one address.
app.post("/lab/events", (req, res) => {
  kept.push(req.body);
  res.json({ received: true });
});

app.get("/banks/:bank/events", (req, res) => {
  res.json(kept);
});

app.listen(process.env.PORT, () => console.log(`Ready for ${banks.length} blood banks`));
