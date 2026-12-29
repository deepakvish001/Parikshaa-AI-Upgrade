import { COURIER_URL } from "./courier.js";

const TO_COURIER = ["X-Branch", "X-Fragile", "Idempotency-Key"];
const TO_COUNTER = ["X-Parcels-Left"];

export async function passOn(req, res, path) {
  const headers = {
    "Content-Type": "application/json",
    "X-Api-Key": process.env.COURIER_KEY,
  };
  for (const name of TO_COURIER) {
    const value = req.headers[name];
    if (value) headers[name] = value;
  }
  if (req.headers["x-branch"]) headers["X-Branch"] = req.headers["x-branch"];

  const answer = await fetch(COURIER_URL + path, {
    method: req.method,
    headers,
    body: req.method === "POST" ? JSON.stringify(req.body) : undefined,
  });

  for (const name of TO_COUNTER) {
    const value = answer.headers.get(name);
    if (value) res.set(name, value);
  }
  res.status(answer.status).type("json").send(await answer.text());
}
