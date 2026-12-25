const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MOD = 998244353;

// product modulo MOD without losing digits
function mul(a, b) {
  const q = Math.floor((a * b) / MOD);
  let r = (Math.imul(a, b) - Math.imul(q, MOD)) | 0;
  if (r < 0) r += MOD;
  if (r >= MOD) r -= MOD;
  return r;
}

function power(b, e) {
  let r = 1;
  for (; e > 0; e >>= 1, b = mul(b, b)) if (e & 1) r = mul(r, b);
  return r;
}

// Lagrange weights of the nodes 0 .. count-1 at the point t
function weights(count, t, inv) {
  const after = new Array(count + 1).fill(1);
  const out = new Array(count);
  for (let i = count - 1; i >= 0; i--) after[i] = mul(after[i + 1], (t - i + MOD) % MOD);
  let before = 1;
  for (let i = 0; i < count; i++) {
    const w = mul(mul(before, after[i + 1]), mul(inv[i], inv[count - 1 - i]));
    out[i] = (count - 1 - i) & 1 ? (MOD - w) % MOD : w;
    before = mul(before, (t - i + MOD) % MOD);
  }
  return out;
}

function dot(a, b) {
  let s = 0;
  for (let i = 0; i < a.length; i++) s = (s + mul(a[i], b[i])) % MOD;
  return s;
}

// Return one score modulo 998244353 for every pair [l, r] of BigInts.
function seasonScores(k, points, queries) {
  const top = k + 3;
  const inv = [1], f = new Array(top).fill(0), p = [0], q = [0];
  let fact = 1;
  for (let i = 1; i < top; i++) {
    fact = mul(fact, i);
    inv.push(power(fact, MOD - 2));
  }
  for (let i = 1; i <= k + 1; i++) f[i] = points[i - 1];
  f[0] = dot(weights(k + 1, MOD - 1, inv), points);
  f[k + 2] = dot(weights(k + 1, k + 1, inv), points);
  for (let x = 1; x < top; x++) {
    p.push((p[x - 1] + f[x]) % MOD);
    q.push((q[x - 1] + mul(x, f[x])) % MOD);
  }
  const big = BigInt(MOD);
  return queries.map(([l, r]) => {
    const high = weights(top, Number(r % big), inv);
    const low = weights(top, Number((l - 1n) % big), inv);
    const gain = (dot(high, p) - dot(low, p) + MOD) % MOD;
    const moved = (dot(high, q) - dot(low, q) + MOD) % MOD;
    return (mul(Number((r + 1n) % big), gain) - moved + MOD) % MOD;
  });
}

const k = Number(data[0]), q = Number(data[1]);
const points = data.slice(2, k + 3).map(Number);
const queries = [];
for (let i = 0; i < q; i++) queries.push([BigInt(data[k + 3 + 2 * i]), BigInt(data[k + 4 + 2 * i])]);
console.log(seasonScores(k, points, queries).join("\n"));
