const MOD = 998244353;
// a * b % MOD without BigInt: the quotient from doubles, the remainder from the low 32 bits.
function mul(a, b) {
  const q = Math.floor((a * b) / MOD);
  let r = (Math.imul(a, b) - Math.imul(q, MOD)) | 0;
  if (r < 0) r += MOD;
  if (r >= MOD) r -= MOD;
  return r;
}

function power(b, e) {
  let r = 1;
  for (; e > 0; e = Math.floor(e / 2), b = mul(b, b)) if (e % 2 === 1) r = mul(r, b);
  return r;
}

const less = (a, f, x) => (a - mul(f, x) + MOD) % MOD; // a - f * x

// w[i] are the 2b weights of atom i, for i = 1..n (w[0] is empty). Return the answers for the traps 1..n.
function hopsWithTrap(n, b, s, w) {
  const table = (width) => Array.from({ length: n + b + 1 }, () => new Array(width).fill(0));
  const rows = table(2 * b + 1); // rows[i][b + d] is column i + d
  const up = table(b + 1); // entry (i, i+u) divided by the pivot
  const low = table(b + 1); // the factor of row i+u
  const [hops, pivot, line, chance] = [0, 0, 0, 0].map(() => new Array(n + b + 1).fill(0));
  for (let i = 1; i <= n; i++) {
    for (let d = 1; d <= b; d++) {
      if (i - d >= 1) rows[i][b - d] = (MOD - w[i][b - d]) % MOD;
      if (i + d <= n) rows[i][b + d] = (MOD - w[i][b + d - 1]) % MOD;
    }
    for (const x of w[i]) hops[i] += x;
    rows[i][b] = hops[i];
  }
  for (let i = 1; i <= n; i++) {
    const inv = power(rows[i][b], MOD - 2);
    pivot[i] = inv;
    for (let u = 1; u <= b; u++) up[i][u] = mul(rows[i][b + u], inv);
    for (let t = 1; t <= b && i + t <= n; t++) {
      const below = rows[i + t];
      const f = mul(below[b - t], inv);
      low[i][t] = f;
      for (let u = 1; u <= b; u++) below[b - t + u] = less(below[b - t + u], f, rows[i][b + u]);
      hops[i + t] = less(hops[i + t], f, hops[i]);
    }
  }
  // row s of the inverse, first half
  line[s] = 1;
  for (let i = s; i <= n; i++) {
    for (let u = 1; u <= b; u++) line[i + u] = less(line[i + u], line[i], up[i][u]);
    line[i] = mul(line[i], pivot[i]);
  }
  const near = Array.from({ length: b + 1 }, () => new Array(b + 1).fill(0)); // inverse at rows and columns i..i+b
  for (let i = n; i >= 1; i--) {
    hops[i] = mul(hops[i], pivot[i]);
    for (let u = 1; u <= b; u++) {
      hops[i] = less(hops[i], up[i][u], hops[i + u]);
      line[i] = less(line[i], low[i][u], line[i + u]);
    }
    for (let r = b; r >= 1; r--) for (let c = b; c >= 1; c--) near[r][c] = near[r - 1][c - 1];
    for (let v = 1; v <= b; v++) {
      near[0][v] = 0;
      near[v][0] = 0;
      for (let u = 1; u <= b; u++) {
        near[0][v] = less(near[0][v], up[i][u], near[u][v]);
        near[v][0] = less(near[v][0], low[i][u], near[v][u]);
      }
    }
    near[0][0] = pivot[i];
    for (let u = 1; u <= b; u++) near[0][0] = less(near[0][0], up[i][u], near[u][0]);
    chance[i] = mul(line[i], power(near[0][0], MOD - 2));
  }
  const answer = [];
  for (let i = 1; i <= n; i++) answer.push(less(hops[s], chance[i], hops[i]));
  return answer;
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const [n, b, s] = data;
const w = [[]];
for (let i = 0; i < n; i++) w.push(data.slice(3 + 2 * b * i, 3 + 2 * b * (i + 1)));
console.log(hopsWithTrap(n, b, s, w).join(" "));
