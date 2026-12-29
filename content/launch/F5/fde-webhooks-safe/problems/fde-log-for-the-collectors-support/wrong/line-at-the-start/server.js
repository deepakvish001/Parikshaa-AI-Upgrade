import express from "express";
import { keep } from "./ledger.js";

const app = express();

// The line is built from the few fields that may be seen. What is not named here stays out.
function lineOf(status, event) {
  const digits = (event?.payer?.phone ?? "").replace(/\D/g, "");
  const shown = { event: event?.id, type: event?.type, flat: event?.flat, phone: digits.slice(-4) };
  const fields = Object.entries(shown).map(([name, value]) => `${name}=${value || "-"}`);
  return `webhook ${status} ${fields.join(" ")}`;
}

function logged(req, res, next) {
  res.on("finish", () => console.log(lineOf(res.statusCode, req.body)));
  next();
}

function rightKey(req, res, next) {
  if (req.query.key !== process.env.PAY_KEY) return res.status(401).json({ error: "Wrong key" });
  next();
}

app.post("/collector/events", rightKey, express.json(), async (req, res) => {
  console.log(lineOf(res.statusCode, req.body));
  await keep(req.body);
  res.json({ received: true });
});

// An error's own text may quote the message, so it is not printed.
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") return res.status(400).json({ error: "Not JSON" });
  res.status(500).json({ error: "Try again later" });
});

app.listen(process.env.PORT, () => console.log("Lake View is open"));
