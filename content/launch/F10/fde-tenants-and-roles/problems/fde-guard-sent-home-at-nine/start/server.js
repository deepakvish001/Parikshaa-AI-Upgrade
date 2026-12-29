import express from "express";
import { changeRole, only, signIn, who } from "./passes.js";

const app = express();
app.use(express.json());

app.post("/sign-in", signIn);
app.use(who); // from here on nobody comes without a good pass
app.get("/me", (req, res) => res.json({ person: req.person.id, society: req.person.society, role: req.person.role }));
app.get("/visits", (req, res) => res.json([]));
app.get("/visits/export", only("supervisor", "admin"), (req, res) => res.type("text/csv").send("slip,visitor\n"));
app.put("/people/:id/role", only("admin"), changeRole);

app.listen(process.env.PORT, () => console.log("The gate book is open"));
