import { createHmac, timingSafeEqual } from "node:crypto";
import express from "express";
import { now } from "./clock.js";
import { collector } from "./collector.js";
import { keep, payments } from "./payments.js";

const FIVE_MINUTES = 5 * 60 * 1000;
const app = express();
app.use(collector);

function isSigned(time, body, sent = "") {
  const right = createHmac("sha256", process.env.PAY_SECRET).update(`${time}.`).update(body).digest("hex");
  const a = Buffer.from(sent);
  const b = Buffer.from(right);
  return a.length === b.length && timingSafeEqual(a, b);
}

app.post("/collector/events", express.raw({ type: "*/*" }), (req, res) => {
  const time = req.get("X-Pay-Time");
  if (!time || !isSigned(time, req.body, req.get("X-Pay-Signature"))) {
    return res.status(401).json({ error: "Not signed by the collector" });
  }
  // A text that is no time gives NaN, and NaN is never <= anything: it is refused too.
  const age = Math.floor(Math.abs(now() - Date.parse(time)) / 60000) * 60000;
  if (!(age <= FIVE_MINUTES)) return res.status(401).json({ error: "Too far from now" });

  keep(JSON.parse(req.body));
  res.json({ received: true });
});

app.get("/office/payments", (req, res) => {
  res.json(payments);
});

app.listen(process.env.PORT, () => console.log("Sunrise Enclave is open"));
