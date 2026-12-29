import { readFile } from "node:fs/promises";
import express from "express";

const app = express();
app.use(express.static("public"));

// How the line to the workshops behaves now: "ok", "hold" (no answer yet), "down", "login" or "cut".
// To try a state yourself: POST /line/hold, and later POST /line/ok.
let line = process.env.LINE ?? "ok";
let waiting = [];

async function answer(res) {
  if (line === "hold") return waiting.push(res);
  if (line === "cut") return res.destroy();
  if (line === "down") return res.status(502).json({ error: "connect ECONNREFUSED 10.2.0.7:8080" });
  if (line === "login") return res.send("<!doctype html><title>Sign in</title><p>Your session has ended.</p>");
  res.json({ cars: JSON.parse(await readFile("cars.json", "utf8")) });
}

app.get("/api/ready", (req, res) => answer(res));

app.post("/line/:state", (req, res) => {
  line = req.params.state;
  const held = waiting;
  waiting = [];
  for (const one of held) answer(one);
  res.status(204).end();
});

app.listen(process.env.PORT, () => console.log("The lobby screen is on"));
