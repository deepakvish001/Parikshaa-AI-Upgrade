const lines = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
const first = lines[0].split(" ");
const f = Number(first[0]);
const c = Number(first[1]);        // at most 10^12, far below 2^53, so Number is exact
const name = lines[1];             // line 2: the whole name
const village = lines[2].trim();   // line 3: one word
console.log("Card " + c);
console.log("Head: " + name + ", " + village);
console.log("Members: " + f);
