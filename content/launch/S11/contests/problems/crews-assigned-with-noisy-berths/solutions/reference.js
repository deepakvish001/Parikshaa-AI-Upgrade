const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 998244353;

function mul(a, b) {
  let r = (Math.imul(a, b) - Math.imul(MOD, Math.floor((a * b) / MOD))) | 0;
  if (r < 0) r += MOD;
  if (r >= MOD) r -= MOD;
  return r;
}

function power(b, e) {
  let r = 1;
  while (e > 0) {
    if (e & 1) r = mul(r, b);
    b = mul(b, b);
    e >>= 1;
  }
  return r;
}

function transform(a, back) {
  const n = a.length;
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) {
      const s = a[i];
      a[i] = a[j];
      a[j] = s;
    }
  }
  for (let len = 2; len <= n; len <<= 1) {
    let w = power(3, (MOD - 1) / len);
    if (back) w = power(w, MOD - 2);
    const half = len >> 1;
    const roots = new Int32Array(half);
    roots[0] = 1;
    for (let i = 1; i < half; i++) roots[i] = mul(roots[i - 1], w);
    for (let i = 0; i < n; i += len) {
      for (let k = 0; k < half; k++) {
        const u = a[i + k], v = mul(a[i + k + half], roots[k]);
        const s = u + v;
        a[i + k] = s >= MOD ? s - MOD : s;
        a[i + k + half] = u >= v ? u - v : u - v + MOD;
      }
    }
  }
  if (back) {
    const inverse = power(n, MOD - 2);
    for (let i = 0; i < n; i++) a[i] = mul(a[i], inverse);
  }
}

function times(a, b) {
  const size = a.length + b.length - 1;
  if (Math.min(a.length, b.length) <= 40) {
    const c = new Int32Array(size);
    for (let i = 0; i < a.length; i++)
      for (let j = 0; j < b.length; j++) c[i + j] = (c[i + j] + mul(a[i], b[j])) % MOD;
    return c;
  }
  let len = 1;
  while (len < size) len <<= 1;
  const p = new Int32Array(len), q = new Int32Array(len);
  p.set(a);
  q.set(b);
  transform(p, false);
  transform(q, false);
  for (let i = 0; i < len; i++) p[i] = mul(p[i], q[i]);
  transform(p, true);
  return p.slice(0, size);
}

// x and y are the two noisy cabins of each crew. Return the count mod 998244353.
function countPlans(m, x, y, t) {
  const n = x.length;
  const top = m + 2 * n + 3;
  const fact = new Int32Array(top), inv = new Int32Array(top);
  fact[0] = 1;
  for (let i = 1; i < top; i++) fact[i] = mul(fact[i - 1], i);
  inv[top - 1] = power(fact[top - 1], MOD - 2);
  for (let i = top - 1; i > 0; i--) inv[i - 1] = mul(inv[i], i);
  const choose = (a, b) => (b < 0 || b > a ? 0 : mul(mul(fact[a], inv[b]), inv[a - b]));
  const links = Array.from({ length: n + m + 1 }, () => []);
  for (let i = 0; i < n; i++) {
    for (const cabin of x[i] === y[i] ? [x[i]] : [x[i], y[i]]) {
      links[i].push(n + cabin);
      links[n + cabin].push(i);
    }
  }
  const seen = new Uint8Array(n + m + 1);
  const buckets = [];
  let count = 0;
  const add = (p) => {
    (buckets[p.length] = buckets[p.length] || []).push(p);
    count++;
  };
  for (let start = 0; start < n; start++) {
    if (seen[start]) continue;
    seen[start] = 1;
    const stack = [start];
    let vertices = 0, ends = 0;
    while (stack.length) {
      const v = stack.pop();
      vertices++;
      ends += links[v].length;
      for (const u of links[v]) {
        if (!seen[u]) {
          seen[u] = 1;
          stack.push(u);
        }
      }
    }
    const edges = ends / 2;
    let poly;
    if (edges === vertices) {
      poly = new Int32Array(edges / 2 + 1);
      for (let k = 0; k <= edges / 2; k++) poly[k] = mul(mul(edges, choose(edges - k, k)), power(edges - k, MOD - 2));
    } else {
      poly = new Int32Array(((edges + 1) >> 1) + 1);
      for (let k = 0; k < poly.length; k++) poly[k] = choose(edges - k + 1, k);
    }
    add(poly);
  }
  let low = 1;
  const take = () => {
    while (!buckets[low] || !buckets[low].length) low++;
    count--;
    return buckets[low].pop();
  };
  while (count > 1) {
    const a = take();
    const b = take();
    add(times(a, b));
  }
  const ways = take();
  let total = 0;
  for (let k = t; k < ways.length; k++) {
    const term = mul(mul(mul(choose(k, t), ways[k]), fact[m - k]), inv[m - n]);
    total = (total + ((k - t) % 2 ? MOD - term : term)) % MOD;
  }
  return total;
}

const [n, m, t] = data;
const x = [], y = [];
for (let i = 0; i < n; i++) {
  x.push(data[3 + 2 * i]);
  y.push(data[4 + 2 * i]);
}
console.log(countPlans(m, x, y, t));
