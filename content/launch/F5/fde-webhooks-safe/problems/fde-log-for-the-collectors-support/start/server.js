import express from "express";
import { keep } from "./ledger.js";

const app = express();

function rightKey(req, res, next) {
  console.log(`${req.method} ${req.originalUrl}`);
  if (req.query.key !== process.env.PAY_KEY) return res.status(401).json({ error: "Wrong key" });
  next();
}

app.post("/collector/events", rightKey, express.json(), async (req, res) => {
  console.log("webhook", req.headers, req.body);
  await keep(req.body);
  res.json({ received: true });
});

app.use((err, req, res, next) => {
  console.error(err);
  if (err.type === "entity.parse.failed") return res.status(400).json({ error: "Not JSON" });
  res.status(500).json({ error: "Try again later" });
});

app.listen(process.env.PORT, () => console.log("Lake View is open"));
