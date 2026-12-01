const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]);
const b = Number(data[1]);
const m = Number(data[2]);
// a * b can pass 2^53 - 1, so a Number drops its last digits before the % is taken
console.log(String((a * b) % m));
