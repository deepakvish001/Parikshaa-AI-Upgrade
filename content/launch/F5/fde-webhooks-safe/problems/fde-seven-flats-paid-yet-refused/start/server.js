import { createHmac, timingSafeEqual } from "node:crypto";
import express from "express";
import { collector } from "./collector.js";
import { keep, payments } from "./payments.js";

const app = express();
app.use(collector);
app.use(express.json());

// Is `sent` the signature of this body?
function isSigned(body, sent = "") {
  const right = createHmac("sha256", process.env.PAY_SECRET).update(body).digest("hex");
  const a = Buffer.from(sent);
  const b = Buffer.from(right);
  return a.length === b.length && timingSafeEqual(a, b);
}

app.post("/collector/events", (req, res) => {
  if (!isSigned(JSON.stringify(req.body), req.get("X-Pay-Signature"))) {
    return res.status(401).json({ error: "Not signed by the collector" });
  }
  keep(req.body, "collector");
  res.json({ received: true });
});

app.post("/office/cash", (req, res) => {
  keep(req.body, "cash");
  res.status(201).json({ received: true });
});

app.get("/office/payments", (req, res) => {
  res.json(payments);
});

app.listen(process.env.PORT, () => console.log("Sahyadri Heights is open"));
