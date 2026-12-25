const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const MOD = 998244353;
function mul(a, b) {
  return (((a * (b >>> 15)) % MOD) * 32768 + a * (b & 32767)) % MOD;
}
function power(b, e) {
  let r = 1;
  for (; e > 0; e >>= 1, b = mul(b, b)) if (e & 1) r = mul(r, b);
  return r;
}
// Gauss-Jordan on the first cols columns; returns the signed product of the pivots.
function reduceRows(rows, cols, pivots) {
  let det = 1;
  let r = 0;
  for (let c = 0; c < cols; c++) {
    let pick = r;
    while (pick < rows.length && rows[pick][c] === 0) pick++;
    if (pick === rows.length) continue;
    if (pick !== r) {
      [rows[r], rows[pick]] = [rows[pick], rows[r]];
      det = (MOD - det) % MOD;
    }
    const top = rows[r];
    det = mul(det, top[c]);
    const inv = power(top[c], MOD - 2);
    for (let j = 0; j < top.length; j++) top[j] = mul(top[j], inv);
    for (let k = 0; k < rows.length; k++) {
      const row = rows[k];
      if (row[c] === 0 || k === r) continue;
      const g = MOD - row[c];
      for (let j = c; j < row.length; j++) row[j] = (row[j] + mul(g, top[j])) % MOD;
    }
    pivots.push(c);
    r++;
  }
  return det;
}

// a is a list of rows, changes a list of [i, j, v]. Return one number per change.
function changedDeterminants(n, a, changes) {
  const rows = a.map((line, i) => {
    const row = new Array(2 * n).fill(0);
    for (let j = 0; j < n; j++) row[j] = line[j];
    row[n + i] = 1;
    return row;
  });
  const cof = Array.from({ length: n }, () => new Array(n).fill(0));
  const pivots = [];
  let det = reduceRows(rows, n, pivots);
  const rank = pivots.length;
  if (rank === n) {
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) cof[i][j] = mul(det, rows[j][n + i]);
  } else {
    det = 0;
    if (rank === n - 1) {
      let free = 0;
      while (free < rank && pivots[free] === free) free++;
      const x = new Array(n).fill(0);
      const y = rows[n - 1].slice(n);
      x[free] = 1;
      for (let k = 0; k < rank; k++) x[pivots[k]] = (MOD - rows[k][free]) % MOD;
      const i0 = y.findIndex((v) => v !== 0);
      const minor = a.filter((_, i) => i !== i0).map((line) => line.filter((_, j) => j !== free));
      const found = [];
      let value = reduceRows(minor, n - 1, found);
      if (found.length < n - 1) value = 0;
      if ((i0 + free) % 2) value = (MOD - value) % MOD;
      const scale = mul(value, power(y[i0], MOD - 2));
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) cof[i][j] = mul(mul(scale, y[i]), x[j]);
    }
  }
  return changes.map(([i, j, v]) => (det + mul((v - a[i - 1][j - 1] + MOD) % MOD, cof[i - 1][j - 1])) % MOD);
}

const [n, q] = data;
const a = [];
for (let i = 0; i < n; i++) a.push(data.slice(2 + i * n, 2 + (i + 1) * n));
const changes = [];
for (let k = 0; k < q; k++) changes.push(data.slice(2 + n * n + 3 * k, 2 + n * n + 3 * k + 3));
console.log(changedDeterminants(n, a, changes).join(" "));
