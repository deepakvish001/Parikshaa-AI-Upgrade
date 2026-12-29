import { setTimeout as wait } from "node:timers/promises";
import express from "express";

const inside = [];
const taken = [];

// Prints one photo. The promise is kept when it has come out, and fails with an Error that has `passing`: true or false.
export function print(photo) {
  taken.push(photo);
  return new Promise((resolve, reject) => inside.push({ photo, resolve, reject }));
}

const fault = (message, passing) => Object.assign(new Error(message), { passing });

// For trying out: plays the machine. The next `count` prints end; those named in `jam` and `damaged` fail.
export const machine = express.Router();

machine.post("/machine/print", async (req, res) => {
  const { count, jam = [], damaged = [] } = req.body;
  let ended = 0;
  while (ended < count) {
    if (inside.length === 0) await wait(20);
    if (inside.length === 0) break;
    const { photo, resolve, reject } = inside.shift();
    if (jam.includes(photo)) reject(fault("Paper jam", true));
    else if (damaged.includes(photo)) reject(fault("File is damaged", false));
    else resolve();
    ended += 1;
    await wait(1);
  }
  await wait(20);
  res.json({ ended });
});

// Every photo that was put into the machine, in this order.
machine.get("/machine", (req, res) => {
  res.json({ taken });
});
