import { readFileSync } from "node:fs";
import { setTimeout as wait } from "node:timers/promises";

// How many texts to a phone fail before one goes: {"9822022222": 1}
const { textsFail } = JSON.parse(readFileSync("trouble.json", "utf8"));

// Sends one text, or throws if it did not go.
export async function sendText(phone, text) {
  await wait(25);
  if (textsFail[phone] > 0) {
    textsFail[phone] -= 1;
    throw new Error("The text did not go");
  }
  console.log(`text to ${phone}: ${text}`);
}
