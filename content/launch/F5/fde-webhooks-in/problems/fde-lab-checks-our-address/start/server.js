import express from "express";

const app = express();
app.use(express.json());

let received = 0;

// The lab opens this address once, before it sends the first event.
app.get("/lab/events", (req, res) => {
  res.send("<h1>Pune blood bank network</h1>");
});

app.post("/lab/events", (req, res) => {
  received += 1;
  res.json({ received });
});

app.listen(process.env.PORT, () => console.log("Ready for the lab"));
