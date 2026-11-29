const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const p = Number(data[0]);
const q = Number(data[1]);
const d = Number(data[2]);
const bill = p * q;                          // at most 10^12: exact in a Number
const part = bill * d;                       // at most 10^14: still below 2^53 - 1, so exact
const discount = (part - (part % 100)) / 100; // whole-number division by 100, done exactly
const pay = bill - discount;
console.log(String(pay));
