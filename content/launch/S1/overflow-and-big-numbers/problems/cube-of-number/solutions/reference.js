const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = BigInt(data[0]);
const cube = n * n * n;   // up to 10^18: past 2^53 - 1, so BigInt
console.log(cube.toString());
