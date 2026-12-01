const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]);
const b = Number(data[1]);
console.log(String(a * b));   // a Number is exact only up to 2^53 - 1: the last digits of a big product are lost
