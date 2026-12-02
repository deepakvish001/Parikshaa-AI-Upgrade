const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
// r and n go up to 10^18, past 2^53, and products of 2 remainders reach 10^18, so BigInt is used.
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
  const r = BigInt(data[1 + 2 * i]);
  const n = BigInt(data[2 + 2 * i]);
  const rm = r % MOD;
  let ans;
  if (rm === 1n) {
    ans = (n + 1n) % MOD;
  } else {
    const pw = powerMod(rm, n + 1n);
    const inv = powerMod(rm - 1n + MOD, MOD - 2n); // Fermat: (r - 1)^(M - 2)
    ans = (((pw - 1n + MOD) % MOD) * inv) % MOD;
  }
  out.push(ans.toString());
}
process.stdout.write(out.join("\n") + "\n");
