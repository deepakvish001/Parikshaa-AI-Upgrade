import express from "express";
import { gates } from "./gates.js";
import { signIn } from "./sign-in.js";

const app = express();
app.use(express.json());
app.use(signIn);
app.use(gates);

app.listen(process.env.PORT, () => console.log("The gate book is open"));
