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

// t[i][j] is the minutes if driver i picks up actor j.
function leastOvertime(n, k, t) {
  const limits = [...new Set([0, ...t.flat()])];
  let best = 1000000000;
  for (const limit of limits) {
    const a = t.map((row) => row.map((x) => Math.max(0, x - limit)));
    const bill = k * limit - hungarian(n, n, a)[1][0];
    best = Math.min(best, bill);
  }
  return best;
}

const [n, k] = data;
const t = [];
for (let i = 0; i < n; i++) t.push(data.slice(2 + i * n, 2 + (i + 1) * n));
console.log(leastOvertime(n, k, t));
