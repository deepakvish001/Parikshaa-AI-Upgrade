import { createHmac, timingSafeEqual } from "node:crypto";
import express from "express";
import { now } from "./clock.js";
import { collector } from "./collector.js";
import { keep, payments } from "./payments.js";

const app = express();
app.use(collector);

function isSigned(body, sent = "") {
  const right = createHmac("sha256", process.env.PAY_SECRET).update(body).digest("hex");
  const a = Buffer.from(sent);
  const b = Buffer.from(right);
  return a.length === b.length && timingSafeEqual(a, b);
}

app.post("/collector/events", express.raw({ type: "*/*" }), (req, res) => {
  if (!isSigned(req.body, req.get("X-Pay-Signature"))) {
    return res.status(401).json({ error: "Not signed by the collector" });
  }
  keep(JSON.parse(req.body));
  res.json({ received: true });
});

app.get("/office/payments", (req, res) => {
  res.json(payments);
});

app.listen(process.env.PORT, () => console.log("Sunrise Enclave is open"));
