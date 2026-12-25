const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const p = Number(data[0]);   // the price of one notebook is already read
const q = Number(data[1]);   // the number of notebooks is already read
const m = Number(data[2]);   // the money paid is already read

const total = p * q;
console.log("Cost: " + q + " x " + p + " = " + total);
console.log("Paid: " + m);
console.log("Change: " + (m - total));
