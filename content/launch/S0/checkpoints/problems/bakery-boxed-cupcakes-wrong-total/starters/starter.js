const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const p = Number(data[0]);   // the price of one cupcake is already read
const b = Number(data[1]);   // the price of one box is already read
const n = Number(data[2]);   // the number of cupcakes is already read

// this gives a wrong total: find and fix the bug
const total = p + b * n;
console.log(total);
