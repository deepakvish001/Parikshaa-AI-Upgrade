const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const C = Number(data[0]);
const a = Number(data[1]);
const b = Number(data[2]);
const net = a - b;
const T = Math.floor((C + net - 1) / net);   // every value stays below 2^53, so a Number is exact here
const h = Math.floor(T / 60);
const mm = T % 60;
console.log(String(T));
console.log(h + ":" + String(mm).padStart(2, "0"));
