import express from "express";
import { BILLING_URL } from "./billing.js";

const BILL_MS = Number(process.env.BILL_MS);

// Billing's status and JSON. The signal covers the whole answer, not only its first line.
async function billing(path, options) {
  const stop = new AbortController();
  const timer = setTimeout(() => stop.abort(new DOMException("late", "TimeoutError")), BILL_MS);
  const answer = await fetch(`${BILLING_URL}${path}`, { ...options, signal: stop.signal }).finally(() => clearTimeout(timer));
  return { status: answer.status, body: await answer.json() };
}

// Billing did not tell us, so we do not tell a story either.
function notKnown(res, ref, err) {
  const slow = err?.name === "TimeoutError";
  res.status(slow ? 504 : 502).json({ ref, state: "not known", error: slow ? "Billing is slow" : "Billing has a problem" });
}

const app = express();
app.use(express.json());

app.post("/orders", async (req, res) => {
  const { ref, item } = req.body;
  let said;
  try {
    said = await billing("/bills", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ref, item }),
    });
  } catch (err) {
    return notKnown(res, ref, err);
  }
  if (said.status === 201) return res.status(201).json({ ref, state: "billed", bill: said.body.bill });
  if (said.status === 409) return res.status(409).json({ ref, state: "not billed", error: "Item finished" });
  notKnown(res, ref);
});

app.get("/orders/:ref", async (req, res) => {
  const { ref } = req.params;
  let said;
  try {
    said = await billing(`/bills?ref=${encodeURIComponent(ref)}`);
  } catch (err) {
    return notKnown(res, ref, err);
  }
  if (said.status !== 200) return notKnown(res, ref);
  if (said.body.length === 0) return res.json({ ref, state: "not billed" });
  res.json({ ref, state: "billed", bill: said.body[0].bill });
});

app.listen(process.env.PORT, () => console.log("The counters can order"));
