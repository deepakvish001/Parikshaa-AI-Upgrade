import { readFileSync } from "node:fs";
import { createServer } from "node:http";
import { setTimeout as wait } from "node:timers/promises";

// Our booking system and the food court's billing, played by two small servers on this machine.
//   booking:  GET /tickets/9826041107   200 [{"at": "2026-12-28T18:05:00+05:30", "show": "...", "paise": 48000}]
//   billing:  GET /bills/9826041107     200 [{"at": "2026-12-28T13:40:00Z", "tray": "...", "paise": 36000}]
// A mobile number that a system has never seen: 404 from that system.
// visitors.json says for a number what each system answers ("says"), or how it fails ("does").
const visitors = JSON.parse(readFileSync("visitors.json", "utf8"));

async function open(name, folder) {
  const server = createServer(async (req, res) => {
    const send = (status, body) => res.writeHead(status, { "content-type": "application/json" }).end(body);
    const side = visitors[req.url.replace(`/${folder}/`, "")]?.[name];
    if (!side) return send(404, '{"error": "never seen"}');
    if (side.does === "answers late") await wait(500);
    if (side.does === "breaks the line") return req.socket.destroy();
    if (side.does === "falls over") return send(500, "[]");
    if (side.does === "shows a notice") return send(200, "<h1>Counting the day</h1>");
    send(200, JSON.stringify(side.says ?? []));
  });
  await new Promise((ready) => server.listen(0, "127.0.0.1", ready));
  server.unref();
  return `http://127.0.0.1:${server.address().port}`;
}

export const BOOKING_URL = await open("booking", "tickets");
export const BILLING_URL = await open("billing", "bills");

// The very first call of a program takes longer than the others. It is made here.
await fetch(BILLING_URL).then((answer) => answer.text());
