const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = BigInt(data[0]);
// a nested ternary with the last 2 words swapped: n < 0n gives "ZERO", and 0 gives "NEGATIVE"
console.log(n > 0n ? "POSITIVE" : n < 0n ? "ZERO" : "NEGATIVE");
