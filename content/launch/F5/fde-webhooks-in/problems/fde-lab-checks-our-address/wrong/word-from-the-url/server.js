import express from "express";

const app = express();
app.use(express.json());

let received = 0;

// The lab opens this address once, before it sends the first event.
app.get("/lab/events", (req, res) => {
  const { code } = req.query;
  const word = req.url.split("word=")[1]?.split("&")[0];
  if (code !== process.env.LAB_CODE) return res.status(403).json({ error: "Wrong code" });
  if (!word) return res.status(400).json({ error: "No word" });
  res.type("text/plain").send(word);
});

app.post("/lab/events", (req, res) => {
  received += 1;
  res.json({ received });
});

app.listen(process.env.PORT, () => console.log("Ready for the lab"));
