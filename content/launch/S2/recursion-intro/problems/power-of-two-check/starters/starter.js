const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// n can be up to 10^18, above 2^53, so it is a BigInt (use 1n, 2n, ...).
// Return true if n is a power of two (1, 2, 4, 8, ...), using recursion (no loop).
// Base cases: n === 1n and odd n. Recursive case: check n / 2n.
function isPowerOfTwo(n) {
  // TODO: your code here
  return false;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const n = BigInt(data[1 + k]);
  out.push(isPowerOfTwo(n) ? "YES" : "NO");
}
process.stdout.write(out.join("\n") + "\n");
