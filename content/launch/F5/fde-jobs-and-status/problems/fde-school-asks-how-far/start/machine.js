import { setTimeout as wait } from "node:timers/promises";
import express from "express";

const waiting = [];
let trays = 0;

// Prints one photo and gives its tray, "A1", "A2" and so on. At the lab a print takes some seconds.
export function print(photo) {
  return new Promise((resolve) => waiting.push(resolve));
}

// For trying out: plays the machine. The next `count` prints come out.
export const machine = express.Router();

machine.post("/machine/print", async (req, res) => {
  let out = 0;
  while (out < req.body.count) {
    if (waiting.length === 0) await wait(20);
    if (waiting.length === 0) break;
    out += 1;
    waiting.shift()(`A${++trays}`);
    await wait(1);
  }
  await wait(20);
  res.json({ out });
});
