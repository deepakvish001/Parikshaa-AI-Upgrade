import { setTimeout as wait } from "node:timers/promises";
import express from "express";

export const sizes = ["35x45mm", "4x6", "5x7", "8x10"];

const orders = [];
const waiting = [];

// Writes one order into the lab's book. Fails with an Error if the photo was not uploaded (here: names that start with "lost").
export function addOrder({ photo, size, copies }) {
  return new Promise((resolve, reject) => {
    waiting.push(() => {
      if (photo.startsWith("lost")) return reject(new Error(`${photo} was not uploaded`));
      orders.push({ photo, size, copies });
      resolve();
    });
  });
}

// For trying out: plays the book. The next `orders` calls of addOrder finish.
export const book = express.Router();

book.post("/book/write", async (req, res) => {
  let written = 0;
  while (written < req.body.orders) {
    if (waiting.length === 0) await wait(20);
    if (waiting.length === 0) break;
    written += 1;
    waiting.shift()();
    await wait(1);
  }
  await wait(20);
  res.json({ written });
});

book.get("/book", (req, res) => {
  res.json(orders);
});
