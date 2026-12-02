const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
// n goes up to 10^18, past 2^53, and base * base can reach 10^18, so BigInt is used.
const MOD = 1000000007n;

function powerMod(base, e) {
  let result = 1n;
  base %= MOD;
  while (e > 0n) {
    if (e & 1n) result = (result * base) % MOD;
    base = (base * base) % MOD;
    e >>= 1n;
  }
  return result;
}

const q = Number(data[0]);
const out = [];
for (let i = 0; i < q; i++) {
  const n = BigInt(data[1 + i]);
  const total = powerMod(26n, n);
  const novowel = powerMod(21n, n);
  out.push(((total - novowel + MOD) % MOD).toString()); // + MOD: never negative
}
process.stdout.write(out.join("\n") + "\n");
