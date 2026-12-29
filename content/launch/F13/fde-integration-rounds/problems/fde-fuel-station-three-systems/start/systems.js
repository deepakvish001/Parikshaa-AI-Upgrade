import { readFileSync } from "node:fs";
import { createServer } from "node:http";
import { setTimeout as wait } from "node:timers/promises";
import { now } from "./clock.js";

// The three firms' systems, played by small servers on this machine. day.json says how each of them answers
// the first time, the second time, and so on; the last word then stays.
const day = JSON.parse(readFileSync("day.json", "utf8"));

async function open(name, path, contents) {
  const plan = [...day[name]];
  const server = createServer(async (req, res) => {
    if (req.url !== path) return res.writeHead(404).end();
    const word = plan.length > 1 ? plan.shift() : plan[0];
    console.log(`${name} is asked`);
    await wait(word === "late" ? 700 : 30);
    if (word === "breaks the line") return req.socket.destroy();
    if (word === "error 500") return res.writeHead(500).end(contents("well"));
    if (word === "notice") return res.writeHead(200, { "content-type": "text/html" }).end("<h1>We are moving house</h1>");
    res.writeHead(200).end(contents(word === "late" ? "well" : word));
  });
  await new Promise((ready) => server.listen(0, "127.0.0.1", ready));
  server.unref();
  const url = `http://127.0.0.1:${server.address().port}`;
  await fetch(url).then((answer) => answer.text()); // the first call of a program is slow, so it is made here
  return url;
}

// The gauge: {"status": "pass"}, "warn" when a tank is nearly empty, "fail" when the gauge itself is ill.
export const TANKS_URL = await open("tanks", "/health", (word) => JSON.stringify({ status: word === "well" ? "pass" : word }));
// The card machines: the text OK, or another word.
export const CARDS_URL = await open("cards", "/ping", (word) => (word === "well" ? "OK" : word));
// The price board phones home each minute. The word in day.json is how many seconds ago it did so last.
export const BOARD_URL = await open("board", "/state", (word) =>
  JSON.stringify({ lastSeen: new Date(now() - (word === "well" ? 20 : Number(word)) * 1000).toISOString() }));
