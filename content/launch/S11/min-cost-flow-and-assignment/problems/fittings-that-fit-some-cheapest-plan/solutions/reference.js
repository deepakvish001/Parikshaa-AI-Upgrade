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

// cost[i][j] is the minutes to alter dress j for dancer i.
function fittingPairs(n, cost) {
  const [u, v, p] = hungarian(n, n, cost);
  const holder = [];
  for (let j = 0; j < n; j++) holder.push(p[j + 1] - 1);
  const tight = (i, j) => cost[i][j] === u[i + 1] + v[j + 1];
  const reach = [];
  for (let start = 0; start < n; start++) {
    const seen = new Array(n).fill(false);
    seen[start] = true;
    const stack = [start];
    while (stack.length) {
      const i = stack.pop();
      for (let j = 0; j < n; j++) {
        const k = holder[j];
        if (tight(i, j) && !seen[k]) {
          seen[k] = true;
          stack.push(k);
        }
      }
    }
    reach.push(seen);
  }
  let total = 0;
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++)
      if (tight(i, j) && reach[holder[j]][i]) total++;
  return total;
}

const n = data[0];
const cost = [];
for (let i = 0; i < n; i++) cost.push(data.slice(1 + i * n, 1 + (i + 1) * n));
console.log(fittingPairs(n, cost));
