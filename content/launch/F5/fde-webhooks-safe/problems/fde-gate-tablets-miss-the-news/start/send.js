import { createHmac } from "node:crypto";
import { now, pause } from "./clock.js";

export async function send(event, gate) {
  // One try, not signed yet, and no second one.
  const answer = await fetch(gate.url, { method: "POST", body: JSON.stringify(event) });
  return { state: "gave up", tries: 1, last: answer.status };
}
