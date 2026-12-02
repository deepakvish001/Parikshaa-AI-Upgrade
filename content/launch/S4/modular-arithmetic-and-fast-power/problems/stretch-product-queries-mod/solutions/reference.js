const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 1000000007;

// a * b mod MOD for a, b < MOD without leaving the exact range of a Number (2^53):
// split b into its high and low 16 bits, so every partial product is below 2^47.
function mulMod(a, b) {
  const hi = Math.floor(b / 65536), lo = b % 65536;
  return ((a * hi) % MOD * 65536 + a * lo) % MOD;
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

let pos = 0;
const n = data[pos++], q = data[pos++];
const a = new Array(n + 1).fill(0);
for (let i = 1; i <= n; i++) a[i] = data[pos++];
const pre = new Array(n + 1).fill(1), ipre = new Array(n + 1).fill(1);
for (let i = 1; i <= n; i++) pre[i] = mulMod(pre[i - 1], a[i]);
ipre[n] = powerMod(pre[n], MOD - 2);
for (let i = n; i >= 1; i--) ipre[i - 1] = mulMod(ipre[i], a[i]);
const out = [];
for (let k = 0; k < q; k++) {
  const l = data[pos++], r = data[pos++];
  out.push(mulMod(pre[r], ipre[l - 1]));
}
process.stdout.write(out.join("\n") + "\n");
