import { readFileSync } from "node:fs";
import { createServer } from "node:http";
import { json } from "node:stream/consumers";
import express from "express";

// The two systems beside us, played by small servers on this machine.
//
// The shop's system keeps the orders of orders.json, oldest first.
//   GET   /orders?state=packed&page=1   {"orders": [{"no", "pin", "state"}], "page": 1, "pages": 3}
//                                       5 orders on a page; &size= may ask for up to 10
//   PATCH /orders/501  {"state": "sent"}
//
// The courier takes parcels.
//   POST /parcels  {"no": 501, "pin": "302001"}   201, or 422 if no van goes there
// An order with "breaks": true ends the courier's line once, before the parcel is taken.
const orders = JSON.parse(readFileSync("orders.json", "utf8")).map((order) => ({ state: "packed", ...order }));
const taken = [];
const refused = [];
let calls = 0;

function reply(res, status, body) {
  res.writeHead(status, { "content-type": "application/json" }).end(JSON.stringify(body));
}

async function shop(req, res) {
  calls += 1;
  if (calls > 600) {
    console.error("The shop's system was asked 600 times. Does this ever end?");
    process.exit(1);
  }
  const { pathname, searchParams: query } = new URL(req.url, "http://shop");
  if (req.method === "PATCH") {
    const order = orders.find(({ no }) => no === Number(pathname.split("/")[2]));
    if (!order) return reply(res, 404, { error: "No such order" });
    order.state = (await json(req)).state;
    return reply(res, 200, order);
  }
  const size = Math.min(Number(query.get("size") ?? 5), 10);
  const page = Number(query.get("page") ?? 1);
  const found = orders.filter(({ state }) => state === query.get("state"));
  reply(res, 200, {
    orders: found.slice((page - 1) * size, page * size).map(({ no, pin, state }) => ({ no, pin, state })),
    page,
    pages: Math.ceil(found.length / size),
  });
}

async function courier(req, res) {
  const { no, pin } = await json(req);
  const order = orders.find((one) => one.no === no);
  if (order.breaks) {
    order.breaks = false;
    return reply(res, 503, { error: "The courier's line broke" });
  }
  if (pin.startsWith("19")) {
    refused.push(no);
    return reply(res, 422, { error: `No van goes to ${pin}` });
  }
  taken.push(no);
  reply(res, 201, { no });
}

async function open(handler) {
  const server = createServer(handler);
  await new Promise((ready) => server.listen(0, "127.0.0.1", ready));
  server.unref();
  return `http://127.0.0.1:${server.address().port}`;
}

export const SHOP_URL = await open(shop);
export const COURIER_URL = await open(courier);

// For looking: which orders the courier took and refused, call by call.
export const desk = express.Router();
desk.get("/courier/day", (req, res) => res.json({ taken, refused }));
