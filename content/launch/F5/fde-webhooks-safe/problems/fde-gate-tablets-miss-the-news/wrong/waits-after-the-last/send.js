import { createHmac } from "node:crypto";
import { now, pause } from "./clock.js";

const WAITS = [1000, 4000, 16000, 64000];

// One try. Gives the status, or "no answer".
async function tryOnce(event, body, gate) {
  const time = String(now());
  const signature = createHmac("sha256", gate.secret).update(`${time}.${body}`).digest("hex");
  try {
    const answer = await fetch(gate.url, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Event-Id": event.id, "X-Time": time, "X-Signature": signature },
      body,
      redirect: "manual",
      signal: AbortSignal.timeout(300),
    });
    await answer.body?.cancel();
    return answer.status;
  } catch {
    return "no answer";
  }
}

const mayWorkLater = (last) => last === "no answer" || last === 429 || last >= 500;

export async function send(event, gate) {
  const body = JSON.stringify(event);
  for (let tries = 1; ; tries++) {
    const last = await tryOnce(event, body, gate);
    if (last >= 200 && last < 300) return { state: "delivered", tries };
    if (!mayWorkLater(last) ) return { state: "gave up", tries, last };
    await pause(WAITS[tries - 1]);
    if (tries === WAITS.length) return { state: "gave up", tries, last };
  }
}
