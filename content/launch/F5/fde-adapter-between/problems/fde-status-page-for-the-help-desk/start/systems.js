import { readFileSync } from "node:fs";
import { createServer } from "node:http";
import { setTimeout as wait } from "node:timers/promises";

// Our booking system and the food court's billing, played by two small servers on this machine.
// Both have  GET /ping.  tonight.json says how each of them answers the first time, the second time, and so on;
// the last word then stays.
const tonight = JSON.parse(readFileSync("tonight.json", "utf8"));
let atWork = 0;

async function open(name) {
  const plan = [...tonight[name]];
  const server = createServer(async (req, res) => {
    const send = (status, body) => res.writeHead(status, { "content-type": "application/json" }).end(body);
    if (req.url !== "/ping") return send(404, "{}");
    const now = plan.length > 1 ? plan.shift() : plan[0];
    atWork += 1;
    console.log(`${name} is asked, systems at work: ${atWork}`);
    await wait(now === "answers late" ? 450 : 40);
    atWork -= 1;
    if (now === "breaks the line") return req.socket.destroy();
    if (now === "fails") return send(500, '{"error": "db-7.inside: no more connections"}');
    if (now === "shows a notice") return send(200, "<h1>We are moving house</h1>");
    if (now === "is not ready") return send(200, '{"ready": false}');
    send(200, '{"ready": true}');
  });
  await new Promise((ready) => server.listen(0, "127.0.0.1", ready));
  server.unref();
  return `http://127.0.0.1:${server.address().port}`;
}

export const BOOKING_URL = await open("booking");
export const BILLING_URL = await open("billing");

// The very first call of a program takes longer than the others. It is made here.
await fetch(BILLING_URL).then((answer) => answer.text());
