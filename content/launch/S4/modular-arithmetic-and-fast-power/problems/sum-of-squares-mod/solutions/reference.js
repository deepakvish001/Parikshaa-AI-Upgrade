const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const MOD = 1000000007n;
// n can be 10^18 and a product of 2 remainders can be about 10^18: both pass 2^53, the exact
// range of a JavaScript number, so the arithmetic is done in BigInt.
function powerMod(a, e) {
  let result = 1n;
  a %= MOD;
  while (e > 0n) {
    if (e & 1n) result = (result * a) % MOD;
    a = (a * a) % MOD;
    e >>= 1n;
  }
  return result;
}
const inv6 = powerMod(6n, MOD - 2n); // 6 * inv6 leaves 1 mod MOD
const q = Number(data[0]);
const out = [];
for (let i = 0; i < q; i++) {
  const a = BigInt(data[1 + i]) % MOD;
  const b = (a + 1n) % MOD;
  const c = (2n * a + 1n) % MOD;
  out.push(((((a * b) % MOD) * c % MOD) * inv6 % MOD).toString());
}
process.stdout.write(out.join("\n") + "\n");
