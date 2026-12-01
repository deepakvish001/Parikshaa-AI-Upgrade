const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = BigInt(data[0]);
const b = BigInt(data[1]);
const m = BigInt(data[2]);
const product = a * b;        // up to 10^18: past 2^53 - 1, so BigInt keeps it exact
const code = product % m;
console.log(code.toString());
