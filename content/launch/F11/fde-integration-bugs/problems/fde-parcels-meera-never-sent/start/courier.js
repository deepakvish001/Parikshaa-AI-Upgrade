import { readFileSync } from "node:fs";
import { createServer } from "node:http";
import { json } from "node:stream/consumers";
import { setTimeout as wait } from "node:timers/promises";
import express from "express";

// The courier, played by a small server on this machine. Each shop has an account of its own.
//   POST /login    {"user": "…", "word": "…"}   201 {"token": "…"}, good for CALLS calls
//   POST /parcels  {"to": "…"}                  201 with the parcel, put on the account of the token
//   GET  /parcels                               200 with the parcels of that account
// A token that is not good, or no more, gets 401.
const CALLS = Number(process.env.COURIER_CALLS ?? 50);
const accounts = new Map(JSON.parse(readFileSync("shops.json", "utf8")).map(({ user, word }) => [user, word]));
const tokens = new Map();
const parcels = [];
const logins = {};

const server = createServer(async (req, res) => {
  const send = (status, body) => {
    res.writeHead(status, { "content-type": "application/json" }).end(JSON.stringify(body));
  };
  const body = req.method === "POST" ? await json(req) : null;
  if (req.url === "/login") {
    await wait(20);
    if (!accounts.has(body.user) || accounts.get(body.user) !== body.word) return send(401, { error: "Not known" });
    logins[body.user] = (logins[body.user] ?? 0) + 1;
    const token = `pass-${tokens.size + 1}`;
    tokens.set(token, { user: body.user, left: CALLS });
    return send(201, { token });
  }
  const pass = tokens.get(req.headers.authorization?.replace("Bearer ", ""));
  if (!pass || pass.left === 0) return send(401, { error: "Please log in" });
  pass.left -= 1;
  if (req.method === "GET") {
    return send(200, parcels.filter(({ user }) => user === pass.user).map(({ parcel, to }) => ({ parcel, to })));
  }
  const parcel = { parcel: `P-${parcels.length + 1}`, to: body.to };
  parcels.push({ ...parcel, user: pass.user });
  send(201, parcel);
});
await new Promise((ready) => server.listen(0, "127.0.0.1", ready));
server.unref();

export const COURIER_URL = `http://127.0.0.1:${server.address().port}`;

// For looking: how often each account has logged in since the start.
export const desk = express.Router();
desk.get("/courier/logins", (req, res) => res.json(logins));
