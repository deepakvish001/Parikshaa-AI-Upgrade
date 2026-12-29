import express from "express";
import { setTimeout as wait } from "node:timers/promises";

let down = false;
const sent = {};

// Hands a text for these flats of one society to the message company. It takes a moment.
// All of them go out, or the promise is rejected and none has gone out.
export async function sendAll(society, flats, text) {
  await wait(30);
  if (down) throw new Error("The message company does not answer");
  sent[society] = (sent[society] ?? 0) + flats.length;
}

// In this practice copy: GET /line shows how many messages have gone out for each society,
// and POST /line with {"down": true} cuts the line.
export const lineDoor = express.Router();
lineDoor.get("/line", (req, res) => res.json(sent));
lineDoor.post("/line", (req, res) => {
  down = req.body.down;
  res.status(204).end();
});
