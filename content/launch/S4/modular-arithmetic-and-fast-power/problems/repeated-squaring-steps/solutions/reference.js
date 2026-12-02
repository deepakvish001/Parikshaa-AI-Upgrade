const tokens = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
// x and k go up to 10^18, past the 2^53 that a Number holds exactly, so they are read as BigInt.
const MOD = 1000000007n;

function powerMod(base, exp, m) {
  let result = 1n % m;
  base %= m;
  while (exp > 0n) {
    if (exp & 1n) result = (result * base) % m;
    base = (base * base) % m;
    exp >>= 1n;
  }
  return result;
}

const q = Number(tokens[0]);
const out = [];
for (let i = 0; i < q; i++) {
  const x = BigInt(tokens[1 + 2 * i]), k = BigInt(tokens[2 + 2 * i]);
  const b = x % MOD;
  const e = powerMod(2n, k, MOD - 1n);
  out.push(b === 0n ? 0n : powerMod(b, e, MOD));
}
process.stdout.write(out.join("\n") + "\n");
