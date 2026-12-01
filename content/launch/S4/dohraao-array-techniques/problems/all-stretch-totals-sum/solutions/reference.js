const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
const MOD = 1000000007n;
// Day i (0-based) lies in (i + 1) * (n - i) stretches. The products pass 2^53, so BigInt does the
// multiplication; a negative amount is shifted into 0..MOD - 1 first.
let total = 0n;
for (let i = 0; i < n; i++) {
  const k = (BigInt(i + 1) * BigInt(n - i)) % MOD;
  const v = ((BigInt(data[1 + i]) % MOD) + MOD) % MOD;
  total = (total + v * k) % MOD;
}
process.stdout.write(total.toString() + "\n");
