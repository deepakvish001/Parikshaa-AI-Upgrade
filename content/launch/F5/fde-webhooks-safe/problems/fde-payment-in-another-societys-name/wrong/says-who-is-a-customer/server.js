import { createHmac, timingSafeEqual } from "node:crypto";
import { readFileSync } from "node:fs";
import express from "express";
import { keep, paymentsOf } from "./books.js";
import { collector } from "./collector.js";

// A Map knows the names in the file and no others; a plain object would also know "constructor".
const societies = new Map(Object.entries(JSON.parse(readFileSync("societies.json", "utf8"))));
const app = express();
app.use(collector);

function isSigned(body, secret, sent = "") {
  const right = createHmac("sha256", secret).update(body).digest("hex");
  const a = Buffer.from(sent);
  const b = Buffer.from(right);
  return a.length === b.length && timingSafeEqual(a, b);
}

app.post("/collector/events", express.raw({ type: "*/*" }), (req, res) => {
  // The header says whose secret to try. The signature proves that the header is true.
  const society = req.get("X-Pay-Society");
  const secret = societies.get(society)?.secret;
  if (!societies.has(society)) return res.status(404).json({ error: "No such society" });
  if (!secret || !isSigned(req.body, secret, req.get("X-Pay-Signature"))) {
    return res.status(401).json({ error: "Not accepted" });
  }

  const event = JSON.parse(req.body);
  if (event.society !== society) return res.status(403).json({ error: "Another society's event" });
  keep(society, event);
  res.json({ received: true });
});

app.get("/office/:society/payments", (req, res) => {
  res.json(paymentsOf(req.params.society));
});

app.listen(process.env.PORT, () => console.log("The books are open"));
