import { isDeepStrictEqual } from "node:util";
import express from "express";
import { z } from "zod";
import { findSender, makeSender, sendWelcome } from "./office.js";
import { insert, rows, societyOf, update } from "./register.js";

export const setup = express.Router();

const Details = z.object({
  name: z.string().min(1),
  plan: z.enum(["small", "large"]),
  gates: z.array(z.string().min(1)).min(1),
  admin: z.object({ name: z.string().min(1), phone: z.string().regex(/^\d{10}$/) }),
});

// Calls for the same code go one after another.
const lastCall = new Map();
function inTurn(code, work) {
  const mine = (lastCall.get(code) ?? Promise.resolve()).then(work);
  lastCall.set(code, mine.catch(() => {}));
  return mine;
}

// Writes the row unless one like it is there from an earlier try.
async function insertOnce(table, row, same) {
  if ((await rows(table, same)).length === 0) await insert(table, row);
}

async function sameAsWritten(code, { name, plan, gates, admin }) {
  const now = await societyOf(code);
  const fresh = now.gates.length === 0 && now.admins.length === 0;
  return now.name === name && now.plan === plan && (fresh || (isDeepStrictEqual(now.gates, gates) && isDeepStrictEqual(now.admins, [admin.phone])));
}

// Brings the society from wherever it stands to "ready". Every step first asks whether it was done.
async function setUp(code, details) {
  const { name, plan, gates, admin } = details;
  const isThis = (row) => row.code === code;
  await insertOnce("societies", { code, name, plan, state: "started", asked: details }, isThis);
  const [society] = await rows("societies", isThis);
  if (!(await sameAsWritten(code, details))) return 409;
  if (society.state === "ready") return 200;

  for (const gate of gates) {
    await insertOnce("gates", { society: code, name: gate }, (row) => row.society === code && row.name === gate);
  }
  await insertOnce("people", { society: code, ...admin, role: "admin" }, (row) => row.society === code && row.role === "admin");

  const sender = society.sender ?? (await findSender(code)) ?? (await makeSender(code));
  await update("societies", isThis, { sender });
  await sendWelcome({ key: `welcome-${code}`, sender, phone: admin.phone, text: `Welcome, ${admin.name}. ${name} is ready.` });
  await update("societies", isThis, { state: "ready" });
  return 201;
}

setup.put("/societies/:code", async (req, res) => {
  const { code } = req.params;
  const sent = Details.safeParse(req.body);
  if (!sent.success) return res.status(400).json({ error: "These details are not complete" });
  try {
    const status = await inTurn(code, () => setUp(code, sent.data));
    if (status === 409) return res.status(409).json({ error: "This code was used with other details" });
    res.status(status).json(await societyOf(code));
  } catch (error) {
    console.error(error);
    res.status(502).json({ error: "Not finished. Send the same call again" });
  }
});
