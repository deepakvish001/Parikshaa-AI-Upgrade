const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const days = Number(data[0]);
const perDay = 86400;
const seconds = days * perDay;   // at most 8.64 * 10^13, below 2^53 - 1: a Number holds it exactly
console.log(String(seconds));
