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

setup.put("/societies/:code", async (req, res) => {
  const { code } = req.params;
  const sent = Details.safeParse(req.body);
  if (!sent.success) return res.status(400).json({ error: "These details are not complete" });
  const { name, plan, gates, admin } = sent.data;

  await insert("societies", { code, name, plan, state: "started" });
  for (const gate of gates) await insert("gates", { society: code, name: gate });
  await insert("people", { society: code, ...admin, role: "admin" });
  const sender = await makeSender(code);
  await update("societies", (row) => row.code === code, { sender });
  await sendWelcome({ key: String(Date.now()), sender, phone: admin.phone, text: `Welcome, ${admin.name}. ${name} is ready.` });
  await update("societies", (row) => row.code === code, { state: "ready" });

  res.status(201).json(await societyOf(code));
});
