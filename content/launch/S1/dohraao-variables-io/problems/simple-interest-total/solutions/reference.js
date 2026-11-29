const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const P = Number(data[0]);
const r = Number(data[1]);
const t = Number(data[2]);
const interest = Math.floor((P * r * t) / 100);   // P * r * t is at most 6e11, far below 2^53, so a Number is exact
console.log(String(interest));
console.log(String(P + interest));
