import { setTimeout as wait } from "node:timers/promises";
import express from "express";

const inside = [];
const out = [];

// Puts one photo into the machine. The promise is kept when the print has come out. There is no way to stop it.
export function print(photo) {
  return new Promise((resolve) => inside.push({ photo, resolve }));
}

// For trying out: plays the machine. The next `count` prints come out.
export const machine = express.Router();

machine.post("/machine/print", async (req, res) => {
  for (let i = 0; i < req.body.count; i++) {
    if (inside.length === 0) await wait(20);
    if (inside.length === 0) break;
    const { photo, resolve } = inside.shift();
    out.push(photo);
    resolve();
    await wait(1);
  }
  await wait(20);
  res.json({ out });
});

machine.get("/machine", (req, res) => {
  res.json({ out });
});
