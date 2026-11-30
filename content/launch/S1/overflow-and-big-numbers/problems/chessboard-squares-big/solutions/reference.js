const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = BigInt(data[0]);
const product = n * (n + 1n) * (2n * n + 1n);   // up to about 2 * 10^18: BigInt keeps it exact
const squares = product / 6n;                   // BigInt division drops the remainder (here there is none)
console.log(squares.toString());
