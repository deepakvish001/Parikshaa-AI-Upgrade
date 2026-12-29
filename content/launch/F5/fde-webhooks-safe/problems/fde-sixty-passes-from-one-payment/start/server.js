import express from "express";
import { clock, now } from "./clock.js";
import { readNonces, writeNonces } from "./nonces.js";
import { passes, printPass } from "./passes.js";
import { collector, isSigned } from "./signed.js";

const app = express();
app.use(clock, collector);

app.post("/collector/events", express.raw({ type: "*/*" }), async (req, res) => {
  if (!isSigned(req)) return res.status(401).json({ error: "Not accepted" });
  const { flat } = JSON.parse(req.body);
  res.json({ pass: printPass(flat) });
});

app.get("/office/nonces", async (req, res) => {
  res.json({ kept: (await readNonces()).length });
});

app.get("/office/passes", (req, res) => {
  res.json(passes);
});

app.listen(process.env.PORT, () => console.log("Silver Oak is open"));
