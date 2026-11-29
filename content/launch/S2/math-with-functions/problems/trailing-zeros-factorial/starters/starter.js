const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return how many zeros are at the end of n! (n factorial).
// n can be up to 10^18, past 2^53: work with BigInt (5n, 0n, ...).
function trailingZeros(n) {
  // TODO: your code here
  return 0n;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  out.push(trailingZeros(BigInt(data[1 + k])).toString());
}
process.stdout.write(out.join("\n") + "\n");
