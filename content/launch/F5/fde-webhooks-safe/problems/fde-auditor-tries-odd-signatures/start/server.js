import { createHmac } from "node:crypto";
import express from "express";
import { collector } from "./collector.js";
import { sameSecret } from "./compare.js";

const app = express();
const payments = [];
app.use(collector);

app.post("/collector/events", express.raw({ type: "*/*" }), (req, res) => {
  const right = createHmac("sha256", process.env.PAY_SECRET).update(req.body ?? "").digest("hex");
  if (!sameSecret(req.get("X-Pay-Signature"), right)) return res.status(401).json({ error: "Not accepted" });
  payments.push(JSON.parse(req.body));
  res.json({ received: true });
});

app.get("/office/payments", (req, res) => {
  if (!sameSecret(req.get("X-Office-Key"), process.env.OFFICE_KEY)) return res.status(401).json({ error: "Not accepted" });
  res.json(payments);
});

app.listen(process.env.PORT, () => console.log("The federation's server is open"));
