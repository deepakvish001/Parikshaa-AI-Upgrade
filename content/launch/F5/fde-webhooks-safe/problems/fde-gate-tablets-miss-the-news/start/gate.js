import { createHmac } from "node:crypto";
import { createServer } from "node:http";
import { now } from "./clock.js";

// The gate's system, on a port of its own. It checks each try, then answers as planned.
export const seen = [];
let plan = [];
export const setPlan = (answers) => { plan = [...answers]; };

export function startGate(secret) {
  const server = createServer(async (req, res) => {
    if (req.url === "/ready") return res.end();
    let body = "";
    for await (const part of req.setEncoding("utf8")) body += part;
    if (req.url !== "/events") {
      seen.push({ followedTo: req.url });
      return res.end("A page for people");
    }

    const time = req.headers["x-time"];
    const right = createHmac("sha256", secret).update(`${time}.${body}`).digest("hex");
    const good = req.method === "POST" && req.headers["x-signature"] === right;
    const fresh = Math.abs(now() - Number(time)) <= 500;
    const answer = !good ? 401 : !fresh ? 408 : (plan.shift() ?? 200);
    seen.push({ id: req.headers["x-event-id"], event: good ? JSON.parse(body) : null, answer });

    if (answer === "hang") return;
    if (answer === "drop") return req.socket.destroy();
    res.writeHead(answer, answer === 302 ? { Location: "/welcome" } : {}).end();
  });
  return new Promise((resolve) => {
    server.listen(0, "127.0.0.1", () => resolve(`http://127.0.0.1:${server.address().port}/events`));
  });
}
