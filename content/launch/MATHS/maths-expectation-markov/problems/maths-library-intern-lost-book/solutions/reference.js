const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const P = 998244353;

function mul(s, t) {
  return (((s * (t >>> 16)) % P) * 65536 + s * (t & 65535)) % P;
}

function inverseOf(value) {
  let result = 1, e = P - 2;
  while (e > 0) {
    if (e & 1) result = mul(result, value);
    value = mul(value, value);
    e >>= 1;
  }
  return result;
}

// Passage i joins a[i] and b[i]; x[v] and y[v] are percents for aisle v (index 0 unused). Return the answer mod P.
function libraryMinutes(n, a, b, x, y) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < a.length; i++) {
    near[a[i]].push(b[i]);
    near[b[i]].push(a[i]);
  }
  const parent = new Int32Array(n + 1);
  const order = [1];
  for (let i = 0; i < order.length; i++) {
    const v = order[i];
    for (const u of near[v])
      if (u !== parent[v]) {
        parent[u] = v;
        order.push(u);
      }
  }
  const hundred = inverseOf(100);
  const keep = new Array(n + 1).fill(0);
  const konst = new Array(n + 1).fill(0);
  const home = new Array(n + 1).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    const v = order[i];
    const degree = near[v].length;
    const stay = mul(100 - x[v] - y[v], hundred);
    const step = degree ? mul(stay, inverseOf(degree)) : 0;
    let left = degree ? 1 : (1 - stay + P) % P;
    let extra = 1, back = mul(y[v], hundred);
    for (const u of near[v]) {
      if (u === parent[v]) continue;
      left = (left - mul(step, keep[u]) + P) % P;
      extra = (extra + mul(step, konst[u])) % P;
      back = (back + mul(step, home[u])) % P;
    }
    if (v === 1) {
      left = (left - back + P) % P;
      back = 0;
    }
    const solve = inverseOf(left);
    keep[v] = mul(step, solve);
    konst[v] = mul(extra, solve);
    home[v] = mul(back, solve);
  }
  return konst[1];
}

const n = data[0];
const a = [], b = [], x = [0], y = [0];
for (let i = 0; i < n - 1; i++) {
  a.push(data[1 + 2 * i]);
  b.push(data[2 + 2 * i]);
}
for (let v = 0; v < n; v++) {
  x.push(data[2 * n - 1 + 2 * v]);
  y.push(data[2 * n + 2 * v]);
}
console.log(libraryMinutes(n, a, b, x, y));
