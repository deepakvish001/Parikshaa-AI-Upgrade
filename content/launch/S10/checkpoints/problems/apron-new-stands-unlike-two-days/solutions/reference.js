const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 998244353;

// (a * b) % MOD without losing digits.
function mul(a, b) {
  return (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
}

// y[i], z[i] are the stands of aircraft i on the last two days. Return the count modulo MOD.
function todayPlans(y, z) {
  const n = y.length;
  const fact = new Array(2 * n + 1).fill(1);
  const inv = new Array(2 * n + 1).fill(1);
  for (let i = 1; i <= 2 * n; i++) {
    fact[i] = mul(fact[i - 1], i);
    if (i > 1) inv[i] = (MOD - mul(Math.floor(MOD / i), inv[MOD % i])) % MOD;
  }
  for (let i = 2; i <= 2 * n; i++) inv[i] = mul(inv[i], inv[i - 1]);
  const choose = (a, b) => mul(mul(fact[a], inv[b]), inv[a - b]);
  const byZ = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) byZ[z[i]] = i;
  const seen = new Uint8Array(n);
  let ways = [1];
  for (let first = 0; first < n; first++) {
    let length = 0;
    for (let i = first; !seen[i]; i = byZ[y[i]]) {
      seen[i] = 1;
      length++;
    }
    if (length === 0) continue;
    const part = new Array(length + 1).fill(1);
    for (let k = 1; k <= length && length > 1; k++) part[k] = (choose(2 * length - k, k) + choose(2 * length - k - 1, k - 1)) % MOD;
    const merged = new Array(ways.length + length).fill(0);
    for (let k = 0; k <= length; k++)
      for (let j = 0; j < ways.length; j++) merged[j + k] = (merged[j + k] + mul(part[k], ways[j])) % MOD;
    ways = merged;
  }
  let total = 0;
  for (let k = 0; k <= n; k++) {
    const term = mul(ways[k], fact[n - k]);
    total = (total + (k % 2 ? MOD - term : term)) % MOD;
  }
  return total;
}

const n = data[0];
console.log(String(todayPlans(data.slice(1, n + 1), data.slice(n + 1, 2 * n + 1))));
