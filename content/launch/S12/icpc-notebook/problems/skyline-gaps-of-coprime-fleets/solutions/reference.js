const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const MOD = 998244353;
const mulMod = (a, b) => (((a * Math.floor(b / 65536)) % MOD) * 65536 + a * (b % 65536)) % MOD;

// t[i], h[i] describe boat i. Return the sum modulo 998244353.
function mastGapSum(t, h) {
  const n = t.length;
  const top = t.reduce((a, b) => Math.max(a, b), 0);
  const mu = new Int32Array(top + 1);
  mu[1] = 1;
  for (let d = 1; d <= top; d++)
    if (mu[d]) for (let m = 2 * d; m <= top; m += d) mu[m] -= mu[d];
  const divisors = Array.from({ length: top + 1 }, () => []);
  for (let d = 1; d <= top; d++)
    if (mu[d]) for (let m = d; m <= top; m += d) divisors[m].push(d);
  const order = t.map((_, i) => i).sort((a, b) => h[a] - h[b]);
  const group = Array.from({ length: top + 1 }, () => []);
  for (const i of order) for (const d of divisors[t[i]]) group[d].push(h[i] % MOD);
  const power = [1];
  for (let i = 1; i <= n; i++) power.push((power[i - 1] * 2) % MOD);
  let total = 0;
  for (let d = 1; d <= top; d++) {
    const masts = group[d];
    const m = masts.length;
    if (m === 0) continue;
    let part = 0;
    for (let i = 0; i < m; i++)
      part = (part + mulMod(masts[i], (power[i] - power[m - 1 - i] + MOD) % MOD)) % MOD;
    total = (total + mu[d] * part) % MOD;
  }
  return (total + MOD) % MOD;
}

const n = data[0];
const t = [];
const h = [];
for (let i = 0; i < n; i++) {
  t.push(data[1 + 2 * i]);
  h.push(data[2 + 2 * i]);
}
console.log(String(mastGapSum(t, h)));
