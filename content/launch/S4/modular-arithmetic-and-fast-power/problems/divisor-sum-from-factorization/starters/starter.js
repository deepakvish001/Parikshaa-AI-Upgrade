const tokens = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
// p and e go up to 10^18: read them as BigInt, a Number is exact only up to 2^53.
const MOD = 1000000007n;
const m = Number(tokens[0]);
let cnt = 0n, total = 0n;   // TODO: the number and the sum of divisors, modulo MOD
for (let i = 0; i < m; i++) {
  const p = BigInt(tokens[1 + 2 * i]), e = BigInt(tokens[2 + 2 * i]);
  // TODO: use the prime p and its exponent e
}
process.stdout.write(cnt + "\n" + total + "\n");
