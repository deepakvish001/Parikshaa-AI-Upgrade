import express from "express";

const app = express();
// The body as bytes, whatever the lab calls it.
app.use(express.raw({ type: () => true }));

const messages = []; // {type, raw}, message n at place n - 1

function read(raw) {
  try {
    return { ok: true, event: JSON.parse(raw.toString("utf8")) };
  } catch {
    return { ok: false };
  }
}

app.post("/lab/events", (req, res) => {
  const raw = Buffer.isBuffer(req.body) ? req.body : Buffer.alloc(0);
  const { ok, event } = read(raw);
  const type = typeof event?.type === "string" ? event.type : null;
  messages.push({ type, raw: ok ? Buffer.from(JSON.stringify(event)) : raw });
  const kept = messages.length;
  if (!ok) return res.status(400).json({ kept, error: "Not JSON" });
  res.json({ kept });
});

app.get("/support/messages", (req, res) => {
  res.json(messages.map(({ type, raw }, i) => ({ n: i + 1, type, bytes: raw.length })));
});

app.get("/support/messages/:n", (req, res) => {
  const message = messages[Number(req.params.n) - 1];
  if (message === undefined) return res.status(404).json({ error: "No such message" });
  res.type("text/plain").send(message.raw);
});

app.listen(process.env.PORT, () => console.log("Ready for the lab"));
