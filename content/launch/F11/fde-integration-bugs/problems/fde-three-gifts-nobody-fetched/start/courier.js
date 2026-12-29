import { readFileSync } from "node:fs";
import { createServer } from "node:http";
import { json } from "node:stream/consumers";

// The courier, played by a small server on this machine.
//   POST /bookings  {"order": "G-1041", "pin": "560034", "grams": 420}
//   201 {"slip": "VAN-1"}   a van will fetch it
//   422 {"error": "…"}      it will not, and why
// courier-day.json says for an order what goes wrong today: one word for each call, then all is well.
const day = JSON.parse(readFileSync("courier-day.json", "utf8"));
let slips = 0;

const server = createServer(async (req, res) => {
  const { order, pin, grams } = await json(req);
  const send = (status, body) => {
    res.writeHead(status, { "content-type": "application/json" }).end(JSON.stringify(body));
  };
  const trouble = day[order]?.shift();
  if (trouble === "breaks the line") return req.socket.destroy();
  if (trouble === "shows a page") {
    return res.writeHead(503, { "content-type": "text/html" }).end("<h1>We are back soon</h1>");
  }
  if (trouble === "is confused") return send(500, { error: "no memory" });
  if (pin.startsWith("19")) return send(422, { error: `No van goes to ${pin}` });
  if (grams > 5000) return send(422, { error: "Heavier than 5 kg" });
  slips += 1;
  send(201, { slip: `VAN-${slips}` });
});
await new Promise((ready) => server.listen(0, "127.0.0.1", ready));
server.unref();

export const COURIER_URL = `http://127.0.0.1:${server.address().port}`;
