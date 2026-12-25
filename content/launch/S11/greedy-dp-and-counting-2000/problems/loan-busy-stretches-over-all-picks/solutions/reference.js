const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 1000000007;

function mul(a, b) {
  return (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
}

// Loan i is open on days l[i]..r[i]. Return the sum modulo 1000000007.
function totalStretches(n, k, l, r) {
  const fact = [1, 1];
  const inv = [1, 1];
  const rec = [0, 1];
  for (let i = 2; i <= n; i++) {
    rec.push(MOD - mul(Math.floor(MOD / i), rec[MOD % i]));
    fact.push(mul(fact[i - 1], i));
    inv.push(mul(inv[i - 1], rec[i]));
  }
  const choose = (m) => (m >= k ? mul(mul(fact[m], inv[k]), inv[m - k]) : 0);
  const starts = Int32Array.from(l).sort();
  const ends = Int32Array.from(r).sort();
  let total = 0;
  let gone = 0;
  for (let i = 0, j = 0; i < n; i = j) {
    const day = starts[i];
    while (j < n && starts[j] === day) j++;
    while (gone < n && ends[gone] < day - 1) gone++;
    const before = i - gone;
    total = (total + choose(n - before) - choose(n - before - (j - i)) + MOD) % MOD;
  }
  return total;
}

const n = data[0];
const k = data[1];
const l = [];
const r = [];
for (let i = 0; i < n; i++) {
  l.push(data[2 + 2 * i]);
  r.push(data[3 + 2 * i]);
}
console.log(String(totalStretches(n, k, l, r)));
