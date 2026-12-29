import express from "express";
import { access, needs } from "./access.js";
import { signIn } from "./sign-in.js";

const app = express();
app.use(express.json());
app.use(signIn);
app.use(access);

app.get("/me", (req, res) => {
  const { person, society } = req.identity;
  res.json({ person, society, roles: req.access.roles, may: req.access.may });
});
app.get("/visits", needs("visits:read"), (req, res) => res.json([]));
app.post("/visits", needs("visits:write"), (req, res) => res.status(201).json({ visitor: req.body?.visitor }));
app.get("/visits/export", needs("visits:export"), (req, res) => res.type("text/csv").send("slip,visitor\n"));
app.post("/notices", needs("notices:write"), (req, res) => res.status(201).json({ text: req.body?.text }));

app.listen(process.env.PORT, () => console.log("The gate book is open"));
