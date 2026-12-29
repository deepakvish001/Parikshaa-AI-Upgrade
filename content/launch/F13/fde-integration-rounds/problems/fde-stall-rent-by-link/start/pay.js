import { createHmac } from "node:crypto";
import { readFileSync } from "node:fs";
import { setTimeout as wait } from "node:timers/promises";
import express from "express";

// The payment firm, played by a small server on this machine: POST /links with {ref, paise}.
let { linksFail } = JSON.parse(readFileSync("trouble.json", "utf8"));
let links = 0;
let events = 0;

const firm = express();
firm.post("/links", express.json(), async (req, res) => {
  await wait(30);
  if (linksFail > 0) {
    linksFail -= 1;
    return res.status(503).json({ error: "come back later" });
  }
  links += 1;
  console.log(`pay: link L-${links} for ${req.body.ref}, ${req.body.paise} paise`);
  res.status(201).json({ link: `L-${links}`, url: `https://pay.example/L-${links}` });
});

export const PAY_URL = await new Promise((ready) => {
  const server = firm.listen(0, "127.0.0.1", () => ready(`http://127.0.0.1:${server.address().port}`));
  server.unref();
});

// For trying out: somebody pays. The firm sends our server a signed event and gives back the status that we answered.
// {"id": "e-1"} sends that event once more; {"forged": true} signs it with another secret.
export const desk = express.Router();
desk.post("/desk/pay", express.json(), async (req, res) => {
  const { link, paise, id = `e-${(events += 1)}`, forged = false } = req.body;
  const body = JSON.stringify({ id, link, paise });
  const signature = createHmac("sha256", forged ? "found-in-the-street" : process.env.PAY_SECRET).update(body).digest("hex");
  const answer = await fetch(`http://127.0.0.1:${process.env.PORT}/pay-events`, {
    method: "POST",
    headers: { "content-type": "application/json", "x-pay-signature": signature },
    body,
  });
  await answer.text();
  res.json({ answered: answer.status });
});
