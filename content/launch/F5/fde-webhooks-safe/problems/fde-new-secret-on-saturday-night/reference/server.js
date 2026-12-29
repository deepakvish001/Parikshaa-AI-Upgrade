import express from "express";
import { clock, now } from "./clock.js";
import { collector, isSigned } from "./collector.js";
import { readSecrets, writeSecrets } from "./secrets.js";

const DAY = 24 * 60 * 60 * 1000;
const iso = (ms) => new Date(ms).toISOString();
const app = express();
app.use(clock, collector);

// The secrets as they count now: an old one whose day is over is no longer there.
function secretsNow() {
  const { current, old } = readSecrets();
  return { current, old: old && now() < old.worksUntil ? old : null };
}

app.post("/collector/events", express.raw({ type: "*/*" }), (req, res) => {
  const { current, old } = secretsNow();
  if (isSigned(req, current)) return res.json({ received: true });
  if (old && isSigned(req, old.secret)) {
    writeSecrets({ current, old: { ...old, events: old.events + 1 } });
    return res.json({ received: true });
  }
  res.status(401).json({ error: "Not accepted" });
});

app.post("/office/secret", express.json(), (req, res) => {
  const secret = req.body?.secret;
  if (typeof secret !== "string" || secret.length < 16) return res.status(400).json({ error: "Too short" });
  const { current } = secretsNow();
  if (secret === current) return res.status(409).json({ error: "Already in use" });
  const worksUntil = now() + DAY;
  writeSecrets({ current: secret, old: { secret: current, worksUntil, events: 0 } });
  res.json({ oldWorksUntil: iso(worksUntil) });
});

app.get("/office/secret", (req, res) => {
  const { old } = secretsNow();
  res.json({ old: old && { worksUntil: iso(old.worksUntil), events: old.events } });
});

app.delete("/office/secret/old", (req, res) => {
  writeSecrets({ current: secretsNow().current, old: null });
  res.status(204).end();
});

// Express answers a body it cannot read with a page that quotes it, and so with a piece of the secret.
app.use((err, req, res, next) => {
  res.status(400).json({ error: "Not readable" });
});

app.listen(process.env.PORT, () => console.log("Orchid Towers is open"));
