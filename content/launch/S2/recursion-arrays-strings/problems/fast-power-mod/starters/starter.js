const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return b^e % m for 0 <= b < m by fast power (recursion, no loop).
// Base case: e === 0n. Recursive case: half = fastPow(b, e / 2n, m) ONCE, square it,
// and multiply by b once more if e is odd. Take % m after every product.
// All values are BigInt (write 1n for one), because e and the products pass 2^53.
function fastPow(b, e, m) {
  // TODO: your code here
  return 0n;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const m = BigInt(data[3 + 3 * k]);
  const b = BigInt(data[1 + 3 * k]);
  // TODO: b can be up to 10^18. Reduce it mod m before the call.
  const e = BigInt(data[2 + 3 * k]);
  out.push(String(fastPow(b, e, m)));
}
process.stdout.write(out.join("\n") + "\n");
