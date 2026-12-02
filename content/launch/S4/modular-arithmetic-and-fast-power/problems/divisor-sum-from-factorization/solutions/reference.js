const tokens = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
// p and e go up to 10^18, past the 2^53 that a Number holds exactly, so everything is BigInt.
const MOD = 1000000007n;

function powerMod(base, exp) {
  let result = 1n;
  base %= MOD;
  while (exp > 0n) {
    if (exp & 1n) result = (result * base) % MOD;
    base = (base * base) % MOD;
    exp >>= 1n;
  }
  return result;
}

const m = Number(tokens[0]);
let cnt = 1n, total = 1n;
for (let i = 0; i < m; i++) {
  const p = BigInt(tokens[1 + 2 * i]), e = BigInt(tokens[2 + 2 * i]);
  cnt = (cnt * ((e + 1n) % MOD)) % MOD;
  const b = p % MOD;
  let term;
  if (b === 1n) {
    term = (e + 1n) % MOD;
  } else {
    const top = (powerMod(b, e + 1n) - 1n + MOD) % MOD;
    term = (top * powerMod((b - 1n + MOD) % MOD, MOD - 2n)) % MOD;
  }
  total = (total * term) % MOD;
}
process.stdout.write(cnt + "\n" + total + "\n");
