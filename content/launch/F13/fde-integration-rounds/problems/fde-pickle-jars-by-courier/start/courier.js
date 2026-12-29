import { readFileSync } from "node:fs";
import { setTimeout as wait } from "node:timers/promises";
import express from "express";

// The courier, played by a small server on this machine. today.json says what goes wrong:
//   "courier": {"GP-205": ["breaks after booking"]}   what happens to the bookings of an order, one after the other;
//      also "breaks before booking", "is closed" (503, nothing booked); when the list is empty, all is well
//   "searchesFail": 1   so many searches get a 500 first
const today = JSON.parse(readFileSync("today.json", "utf8"));
const parcels = [];
let last = 900;

const courier = express();
courier.use(express.json());

courier.post("/parcels", async (req, res) => {
  const { ref, name, phone, pincode, kg, collect } = req.body;
  await wait(40);
  const trouble = today.courier[ref]?.shift();
  if (trouble === "breaks before booking") return req.socket.destroy();
  if (trouble === "is closed") return res.status(503).json({ error: "closed" });
  if (!name || !phone || !(kg > 0) || !Number.isInteger(collect)) return res.status(400).json({ error: "name, phone, kg, collect" });
  if (pincode.startsWith("79")) return res.status(422).json({ error: "we do not go there" });
  last += 1;
  parcels.push({ ref, awb: `C-${last}` });
  console.log(`courier: C-${last} for ${ref}, ${kg} kg, collect ${collect}, to ${pincode}`);
  if (trouble === "breaks after booking") return req.socket.destroy();
  res.status(201).json({ awb: `C-${last}` });
});

courier.get("/parcels", async (req, res) => {
  await wait(20);
  if (today.searchesFail > 0) {
    today.searchesFail -= 1;
    return res.status(500).json({ error: "search is down" });
  }
  const found = parcels.find((parcel) => parcel.ref === req.query.ref);
  if (!found) return res.status(404).json({ error: "no such parcel" });
  res.json({ awb: found.awb });
});

export const COURIER_URL = await new Promise((ready) => {
  const server = courier.listen(0, "127.0.0.1", () => ready(`http://127.0.0.1:${server.address().port}`));
  server.unref();
});
