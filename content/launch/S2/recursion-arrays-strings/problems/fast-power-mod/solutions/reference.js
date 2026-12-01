const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// b^e % m for 0 <= b < m. Each call halves e, so the depth is about log2(e) + 2.
// b, e and m are BigInt: e can be 10^18 and half * half can be 10^18, far above 2^53.
function fastPow(b, e, m) {
  // Base case: b^0 = 1, and 1 % m makes it 0 when m = 1.
  if (e === 0n) return 1n % m;
  // Leap of faith: half = b^(e / 2) % m. Compute it ONCE, then square it.
  const half = fastPow(b, e / 2n, m);
  let result = (half * half) % m;
  // If e is odd, one more factor b is needed.
  if (e % 2n === 1n) result = (result * b) % m;
  return result;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const m = BigInt(data[3 + 3 * k]);
  // Reduce b first, so every product is of two numbers below m.
  const b = BigInt(data[1 + 3 * k]) % m;
  const e = BigInt(data[2 + 3 * k]);
  out.push(String(fastPow(b, e, m)));
}
process.stdout.write(out.join("\n") + "\n");
