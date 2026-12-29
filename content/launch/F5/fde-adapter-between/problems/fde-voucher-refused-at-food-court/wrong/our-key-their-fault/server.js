import { randomUUID } from "node:crypto";
import express from "express";
import { BILLING_URL } from "./billing.js";

// What billing said, or an error that tells why it said nothing we can use.
async function redeem(code) {
  const answer = await fetch(`${BILLING_URL}/redeem`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ V: code }),
  });
  const text = await answer.text();
  if (answer.status !== 200) throw new Error(`status ${answer.status}: ${text}`);
  return JSON.parse(text);
}

// Neither the visitor nor the counter can do anything about this one: we must.
function ourProblem(res, voucher, details) {
  const ref = randomUUID();
  console.error(`${ref} voucher ${voucher}: billing ${details}`);
  res.status(502).json({ error: "Billing has a problem", ref });
}

const app = express();

app.post("/vouchers/:code/redeem", async (req, res) => {
  const voucher = req.params.code;
  let said;
  try {
    said = await redeem(voucher);
  } catch (err) {
    return ourProblem(res, voucher, `gave no answer we can read: ${err.message}`);
  }
  switch (said?.RC) {
    case "00":
      return res.json({ voucher, paise: said.AMT });
    case "17":
      return res.status(409).json({ error: "This voucher is used already" });
    case "21":
      return res.status(404).json({ error: "No such voucher" });
    case "90":
      return res.status(503).set("Retry-After", String(said.WAIT)).json({ error: "Billing is busy" });
    case "40":
      return res.status(401).json({ error: "Not allowed" });
    default:
      return ourProblem(res, voucher, `answered RC ${said?.RC}, MSG ${said?.MSG}`);
  }
});

app.listen(process.env.PORT, () => console.log("Vouchers can be redeemed"));
