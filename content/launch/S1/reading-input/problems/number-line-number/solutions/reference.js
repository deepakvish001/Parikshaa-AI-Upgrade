const lines = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
const r = Number(lines[0]);      // line 1: the room
const name = lines[1];           // line 2: the whole name, spaces and all
const n = Number(lines[2]);      // line 3: the nights
console.log("Room " + r + ": " + name + " for " + n + " nights");
