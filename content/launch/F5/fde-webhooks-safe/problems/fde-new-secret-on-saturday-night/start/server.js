import express from "express";
import { clock, now } from "./clock.js";
import { collector, isSigned } from "./collector.js";
import { readSecrets, writeSecrets } from "./secrets.js";

const app = express();
app.use(clock, collector);

app.post("/collector/events", express.raw({ type: "*/*" }), (req, res) => {
  const { current } = readSecrets();
  if (!isSigned(req, current)) return res.status(401).json({ error: "Not accepted" });
  res.json({ received: true });
});

app.post("/office/secret", express.json(), (req, res) => {
  // Last year's way: the new one alone, at once.
  writeSecrets({ current: req.body.secret, old: null });
  res.json({ oldWorksUntil: new Date(now()).toISOString() });
});

app.listen(process.env.PORT, () => console.log("Orchid Towers is open"));
