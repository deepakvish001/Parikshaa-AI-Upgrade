import { readFileSync } from "node:fs";
import { createServer } from "node:http";
import { json } from "node:stream/consumers";

// Our booking system and the food court's billing, played by two small servers on this machine.
//   booking  POST   /seats        {"ref", "show", "seat"}   201 {"ticket": "T-1"}, or 409 when the seat is taken
//            DELETE /seats/T-1                              204, or 404 when there is no such ticket (any more)
//   billing  POST   /bills        {"ref", "meal"}           201 {"bill": 8801}, or 409 when the meal is finished
//            GET    /bills?ref=W-301                        200 with the bills of this ref: [{"bill": 8801}]
// tonight.json says for a ref how a call behaves: one word, or a list of words for the first call, the second, …
const tonight = JSON.parse(readFileSync("tonight.json", "utf8"));
const tickets = new Map();
const bills = [];
let lastTicket = 0;

function mood(ref, call) {
  const plan = tonight[ref]?.[call];
  return Array.isArray(plan) ? plan.shift() : plan;
}

async function open(answer) {
  const server = createServer(async (req, res) => {
    const send = (status, body) => res.writeHead(status, { "content-type": "application/json" }).end(body && JSON.stringify(body));
    await answer(req, send, () => req.socket.destroy());
  });
  await new Promise((ready) => server.listen(0, "127.0.0.1", ready));
  server.unref();
  return `http://127.0.0.1:${server.address().port}`;
}

export const BOOKING_URL = await open(async (req, send, breakLine) => {
  if (req.method === "POST") {
    const { ref, show, seat } = await json(req);
    if (mood(ref, "book") === "falls over") return send(500);
    if ([...tickets.values()].some((t) => t.show === show && t.seat === seat)) return send(409, { error: "taken" });
    const ticket = `T-${(lastTicket += 1)}`;
    tickets.set(ticket, { ref, show, seat });
    console.log(`booking: ${seat} is taken by ${ref}`);
    return send(201, { ticket });
  }
  const id = req.url.replace("/seats/", "");
  const ticket = tickets.get(id);
  if (req.method !== "DELETE" || !ticket) return send(404, { error: "no such ticket" });
  const now = mood(ticket.ref, "give back");
  if (now === "falls over") return send(500);
  tickets.delete(id);
  console.log(`booking: ${ticket.seat} is free again`);
  if (now === "does it, then breaks the line") return breakLine();
  send(204);
});

export const BILLING_URL = await open(async (req, send, breakLine) => {
  if (req.method === "POST") {
    const { ref } = await json(req);
    console.log(`billing: a meal is ordered for ${ref}`);
    const now = mood(ref, "bill");
    if (now === "is out of it") return send(409, { error: "finished" });
    if (now === "falls over") return send(500);
    bills.push({ ref, bill: 8801 + bills.length });
    if (now === "does it, then breaks the line") return breakLine();
    return send(201, { bill: bills.at(-1).bill });
  }
  const ref = new URL(req.url, "http://billing").searchParams.get("ref");
  if (mood(ref, "look") === "falls over") return send(500);
  send(200, bills.filter((b) => b.ref === ref).map(({ bill }) => ({ bill })));
});
