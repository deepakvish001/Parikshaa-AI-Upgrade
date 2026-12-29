import { readFileSync } from "node:fs";
import { createServer } from "node:http";
import { setTimeout as wait } from "node:timers/promises";
import express from "express";

// This file plays the clock on the wall and the food court's billing.
//   now()                      the time in milliseconds; it moves only when a check moves it
//   GET  {BILLING_URL}/menu/0417    200 [{"name": "Tea", "paise": 3000}], 404, or a failure
//   POST /stage                {"seconds": 61}, {"billing": "falls over"}, {"tea": 3500}: for the checks alone
let clock = Date.parse("2026-12-28T20:00:00+05:30");
let billing = "is well";
const menus = JSON.parse(readFileSync("menus.json", "utf8"));

export const now = () => clock;

export const stage = express.Router();
stage.post("/stage", express.json(), (req, res) => {
  clock += (req.body.seconds ?? 0) * 1000;
  billing = req.body.billing ?? billing;
  if (req.body.tea) for (const menu of Object.values(menus)) menu[0].paise = req.body.tea;
  res.status(204).end();
});

const server = createServer(async (req, res) => {
  const outlet = req.url.replace("/menu/", "");
  console.log(`billing is asked for ${outlet}`);
  const send = (status, body) => res.writeHead(status, { "content-type": "application/json" }).end(body);
  const mood = billing;
  const body = JSON.stringify(menus[outlet]);
  await wait(60);
  if (mood === "breaks the line") return req.socket.destroy();
  if (mood === "falls over") return send(500, "[]");
  if (mood === "shows a notice") return send(200, "<h1>Stock taking</h1>");
  send(body ? 200 : 404, body ?? '{"error": "no such outlet"}');
});
await new Promise((ready) => server.listen(0, "127.0.0.1", ready));
server.unref();

export const BILLING_URL = `http://127.0.0.1:${server.address().port}`;
