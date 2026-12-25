const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 998244353;

// product modulo MOD without losing digits
function mul(a, b) {
  const q = Math.floor((a * b) / MOD);
  let r = (Math.imul(a, b) - Math.imul(q, MOD)) | 0;
  if (r < 0) r += MOD;
  if (r >= MOD) r -= MOD;
  return r;
}

// Return the m + 1 counts modulo 998244353.
function crewCounts(m, k, free, senior) {
  const n = free.length, size = 1 << m;
  const all = new Int32Array(size), jun = new Int32Array(size);
  for (let i = 0; i < n; i++) {
    all[free[i]]++;
    if (!senior[i]) jun[free[i]]++;
  }
  for (let b = 0; b < m; b++)
    for (let s = 0; s < size; s++)
      if (!((s >> b) & 1)) {
        all[s] += all[s | (1 << b)];
        jun[s] += jun[s | (1 << b)];
      }
  const choose = new Array(n + 1).fill(0), inv = new Array(n + 2).fill(1);
  const g = new Array(size).fill(0), res = new Array(m + 1).fill(0);
  choose[k] = 1;
  for (let i = 2; i <= n; i++) inv[i] = MOD - mul(Math.floor(MOD / i), inv[MOD % i]);
  for (let c = k + 1; c <= n; c++) choose[c] = mul(mul(choose[c - 1], c), inv[c - k]);
  for (let s = 0; s < size; s++) g[s] = (choose[all[s]] - choose[jun[s]] + MOD) % MOD;
  for (let b = 0; b < m; b++)
    for (let s = 0; s < size; s++)
      if (!((s >> b) & 1)) g[s] = (g[s] - g[s | (1 << b)] + MOD) % MOD;
  for (let days = 0; days < size; days++) {
    let d = 0;
    for (let x = days; x; x &= x - 1) d++;
    res[d] = (res[d] + g[days]) % MOD;
  }
  return res;
}

const [m, n, k] = data;
console.log(crewCounts(m, k, data.slice(3, 3 + n), data.slice(3 + n, 3 + 2 * n)).join(" "));
