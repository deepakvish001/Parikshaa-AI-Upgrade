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

// Renting room j costs f[j] and it holds cap[j] actors; d[i][j] is a fare.
function cheapestRooms(n, m, f, cap, d) {
  let best = -1;
  for (let mask = 1; mask < 1 << m; mask++) {
    let rent = 0;
    const places = [];
    for (let j = 0; j < m; j++)
      if ((mask >> j) & 1) {
        rent += f[j];
        for (let k = 0; k < cap[j]; k++) places.push(j);
      }
    if (places.length < n) continue;
    const a = d.map((row) => places.map((j) => row[j]));
    const total = rent - hungarian(n, places.length, a)[1][0];
    if (best < 0 || total < best) best = total;
  }
  return best;
}

const [n, m] = data;
const f = data.slice(2, 2 + m);
const cap = data.slice(2 + m, 2 + 2 * m);
const d = [];
for (let i = 0; i < n; i++) d.push(data.slice(2 + 2 * m + i * m, 2 + 2 * m + (i + 1) * m));
console.log(cheapestRooms(n, m, f, cap, d));
