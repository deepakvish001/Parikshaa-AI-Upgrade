const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 1000000007;

// x * y mod MOD for x, y < MOD, without passing 2^53: split y into 15-bit halves.
function mulMod(x, y) {
  return ((x * (y >>> 15)) % MOD * 32768 + x * (y & 32767)) % MOD;
}

function powerMod(base, exp) {
  let result = 1;
  base %= MOD;
  while (exp > 0) {
    if (exp % 2 === 1) result = mulMod(result, base);
    base = mulMod(base, base);
    exp = Math.floor(exp / 2);
  }
  return result;
}

const q = data[0];
let N = 0;
for (let k = 0; k < q; k++) N = Math.max(N, data[1 + 2 * k]);
const fact = new Float64Array(N + 1), invfact = new Float64Array(N + 1);
fact[0] = 1;
for (let i = 1; i <= N; i++) fact[i] = mulMod(fact[i - 1], i);
invfact[N] = powerMod(fact[N], MOD - 2);
for (let i = N; i >= 1; i--) invfact[i - 1] = mulMod(invfact[i], i);
const out = [];
for (let k = 0; k < q; k++) {
  const n = data[1 + 2 * k], r = data[2 + 2 * k];
  out.push(mulMod(mulMod(fact[n], invfact[r]), invfact[n - r]));
}
process.stdout.write(out.join("\n") + "\n");
