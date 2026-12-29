import express from "express";
import { pauses } from "./clock.js";
import { seen, setPlan, startGate } from "./gate.js";
import { send } from "./send.js";

const secret = process.env.GATE_SECRET;
const gate = { url: await startGate(secret), secret };
// The first fetch of a program is slow. This one is it, before anybody waits.
await fetch(new URL("/ready", gate.url));
const app = express();
app.use(express.json());

app.post("/events", async (req, res) => {
  res.json(await send(req.body, gate));
});

// For trying out.
app.post("/gate/plan", (req, res) => {
  setPlan(req.body.answers);
  res.status(204).end();
});
app.get("/gate/seen", (req, res) => {
  res.json(seen);
});
app.get("/pauses", (req, res) => {
  res.json(pauses);
});

app.listen(process.env.PORT, () => console.log("Lotus Park is open"));
