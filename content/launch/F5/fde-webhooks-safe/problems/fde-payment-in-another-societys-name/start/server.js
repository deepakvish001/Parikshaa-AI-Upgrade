import { createHmac, timingSafeEqual } from "node:crypto";
import { readFileSync } from "node:fs";
import express from "express";
import { keep, paymentsOf } from "./books.js";
import { collector } from "./collector.js";

const societies = JSON.parse(readFileSync("societies.json", "utf8"));
const app = express();
app.use(collector);

function isSigned(body, secret, sent = "") {
  const right = createHmac("sha256", secret).update(body).digest("hex");
  const a = Buffer.from(sent);
  const b = Buffer.from(right);
  return a.length === b.length && timingSafeEqual(a, b);
}

app.post("/collector/events", express.raw({ type: "*/*" }), (req, res) => {
  const sent = req.get("X-Pay-Signature");
  const known = Object.values(societies).some(({ secret }) => isSigned(req.body, secret, sent));
  if (!known) return res.status(401).json({ error: "Not accepted" });

  const event = JSON.parse(req.body);
  keep(event.society, event);
  res.json({ received: true });
});

app.get("/office/:society/payments", (req, res) => {
  res.json(paymentsOf(req.params.society));
});

app.listen(process.env.PORT, () => console.log("The books are open"));
