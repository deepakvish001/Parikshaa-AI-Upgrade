import { existsSync, readFileSync, writeFileSync } from "node:fs";
import express from "express";
import { setTimeout as wait } from "node:timers/promises";
import { trouble } from "./trouble.js";

// The message company. It is another house: what is made there stays, whatever happens to us.
const made = existsSync("office.json") ? JSON.parse(readFileSync("office.json", "utf8")) : { senders: [], sent: [], keys: [] };
const write = () => writeFileSync("office.json", JSON.stringify(made));

// Makes a new sender for this society and returns its number, like "S-1". Each one costs 2,000 rupees.
export async function makeSender(society) {
  await wait(20);
  trouble("makeSender", "before");
  const sender = `S-${made.senders.length + 1}`;
  made.senders.push({ society, sender });
  write();
  trouble("makeSender", "after");
  return sender;
}

// The number of the sender that was made for this society, or undefined.
export async function findSender(society) {
  await wait(20);
  return made.senders.find((one) => one.society === society)?.sender;
}

// Sends one message. If the key was used before, nothing is sent again.
export async function sendWelcome({ key, sender, phone, text }) {
  await wait(20);
  trouble("sendWelcome", "before");
  if (!made.keys.includes(key)) {
    made.keys.push(key);
    made.sent.push({ sender, phone, text });
    write();
  }
  trouble("sendWelcome", "after");
}

// GET /office shows what was made and sent.
export const officeDoor = express.Router();
officeDoor.get("/office", (req, res) => res.json({ senders: made.senders, sent: made.sent }));
