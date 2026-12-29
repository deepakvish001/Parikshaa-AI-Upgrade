import express from "express";
import { incidents } from "./incidents.js";
import { signIn } from "./sign-in.js";

const app = express();
app.use(express.json());
app.use(signIn);
app.use(incidents);

app.listen(process.env.PORT, () => console.log("The incident book is open"));
