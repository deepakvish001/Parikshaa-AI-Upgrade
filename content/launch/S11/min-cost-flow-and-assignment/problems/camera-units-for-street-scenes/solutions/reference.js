const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function hungarian(n, m, a) {
  const u = new Array(n + 1).fill(0);
  const v = new Array(m + 1).fill(0);
  const p = new Array(m + 1).fill(0);
  const way = new Array(m + 1).fill(0);
  for (let i = 1; i <= n; i++) {
    p[0] = i;
    let j0 = 0;
    const low = new Array(m + 1).fill(Infinity);
    const used = new Array(m + 1).fill(false);
    do {
      used[j0] = true;
      const i0 = p[j0];
      let j1 = 0, delta = Infinity;
      for (let j = 1; j <= m; j++) {
        if (used[j]) continue;
        const cur = a[i0 - 1][j - 1] - u[i0] - v[j];
        if (cur < low[j]) { low[j] = cur; way[j] = j0; }
        if (low[j] < delta) { delta = low[j]; j1 = j; }
      }
      for (let j = 0; j <= m; j++) {
        if (used[j]) { u[p[j]] += delta; v[j] -= delta; }
        else low[j] -= delta;
      }
      j0 = j1;
    } while (p[j0] !== 0);
    while (j0 !== 0) {
      const j1 = way[j0];
      p[j0] = p[j1];
      j0 = j1;
    }
  }
  return [u, v, p];
}

// Scene i runs from s[i] to e[i] at metre x[i].
function cheapestShoot(n, h, s, e, x) {
  const a = [];
  for (let j = 0; j < n; j++) {
    const row = new Array(2 * n).fill(h);
    for (let i = 0; i < n; i++) {
      const walk = Math.abs(x[i] - x[j]);
      row[i] = e[i] + walk <= s[j] ? walk : 1000000000;
    }
    a.push(row);
  }
  const p = hungarian(n, 2 * n, a)[2];
  let total = 0;
  for (let j = 1; j <= 2 * n; j++)
    if (p[j]) total += a[p[j] - 1][j - 1];
  return total;
}

const [n, h] = data;
const s = [], e = [], x = [];
for (let i = 0; i < n; i++) {
  s.push(data[2 + 3 * i]);
  e.push(data[3 + 3 * i]);
  x.push(data[4 + 3 * i]);
}
console.log(cheapestShoot(n, h, s, e, x));
