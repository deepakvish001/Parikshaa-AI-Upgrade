const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const c = Number(data[0]);
const p = Number(data[1]);
const s = Number(data[2]);
const sales = c * p;
const closing = s + sales;
console.log(sales + " " + closing);
