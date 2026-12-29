import { appendFileSync, existsSync, readFileSync } from "node:fs";
import { setTimeout as wait } from "node:timers/promises";
import express from "express";

// The machine's own log, on its own disk: one line for each print that has come out.
const LOG = "machine-log.txt";
const log = () => (existsSync(LOG) ? readFileSync(LOG, "utf8").trim().split("\n").map((line) => JSON.parse(line)) : []);

const inside = [];

// Prints one photo. `ref` is the caller's own name for this one print.
export function print(ref, photo) {
  return new Promise((resolve) => inside.push({ ref, photo, resolve }));
}

// Has a print with this name come out?
export function cameOut(ref) {
  return log().some((p) => p.ref === ref);
}

// For trying out: plays the machine. The next `count` prints come out; with `cut` nobody hears of the last one.
export const machine = express.Router();

machine.post("/machine/print", async (req, res) => {
  const { count, cut } = req.body;
  let out = 0;
  while (out < count) {
    if (inside.length === 0) await wait(20);
    if (inside.length === 0) break;
    const { ref, photo, resolve } = inside.shift();
    appendFileSync(LOG, `${JSON.stringify({ ref, photo })}\n`);
    out += 1;
    if (!(cut && out === count)) resolve();
    await wait(1);
  }
  await wait(20);
  res.json({ out });
});

machine.get("/machine/log", (req, res) => {
  res.json(log().map((p) => p.photo));
});
