const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const l = BigInt(data[0]);
const w = BigInt(data[1]);
const h = BigInt(data[2]);
const vol = l * w * h;   // up to 10^18: past 2^53 - 1, so BigInt
console.log(vol.toString());
