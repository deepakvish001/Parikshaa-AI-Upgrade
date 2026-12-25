const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const MOD = 1000000007;

// a * b % MOD without losing digits: b is split into two 16-bit halves.
function mul(a, b) {
  return (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
}

// order lists the scene numbers as filmed. Return the count of other orders, mod 1000000007.
function otherOrders(n, order) {
  const fact = new Array(n + 1).fill(1);
  for (let i = 1; i <= n; i++) fact[i] = mul(fact[i - 1], i);
  let base = fact[n];
  let result = 1;
  for (let e = MOD - 2; e > 0; e = Math.floor(e / 2)) {
    if (e % 2 === 1) result = mul(result, base);
    base = mul(base, base);
  }
  const inv = new Array(n + 1).fill(1);
  inv[n] = result;
  for (let i = n; i > 0; i--) inv[i - 1] = mul(inv[i], i);
  const at = new Int32Array(n + 2);
  const before = new Int32Array(n + 2);
  const after = new Int32Array(n + 2);
  const below = new Int32Array(n + 2);
  const ways = new Array(n + 2).fill(1);
  for (let i = 0; i < n; i++) at[order[i]] = i + 1;
  for (let k = 1; k <= n; k++) {
    before[k] = k - 1;
    after[k] = k + 1;
  }
  for (let i = n - 1; i > 0; i--) {
    const k = order[i];
    const a = before[k];
    const b = after[k];
    const p = at[a] > at[b] ? a : b;
    after[a] = b;
    before[b] = a;
    const s = below[p];
    const t = below[k] + 1;
    ways[p] = mul(mul(ways[p], ways[k]), mul(mul(fact[s + t], inv[s]), inv[t]));
    below[p] = s + t;
  }
  return (ways[order[0]] - 1 + MOD) % MOD;
}

const n = data[0];
const order = data.slice(1);
console.log(otherOrders(n, order));
