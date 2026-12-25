const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Island i (2..n) has a bridge of length w[i] to island par[i] < i. Return the smallest total.
function leastWalk(n, m, par, w) {
  const need = 2 * m;
  const best = [];
  for (let i = 0; i <= n; i++) best.push([0, 0]);
  for (let child = n; child >= 2; child--) {
    const p = par[child];
    const below = best[child];
    const above = best[p];
    const size = Math.min(need + 1, above.length + below.length - 1);
    const merged = new Array(size).fill(Infinity);
    for (let a = 0; a < above.length && a < size; a++)
      for (let b = 0; b < below.length && a + b < size; b++) {
        const total = above[a] + below[b] + (b & 1 ? w[child] : 0);
        if (total < merged[a + b]) merged[a + b] = total;
      }
    best[p] = merged;
    best[child] = null;
  }
  return best[1][need];
}

const n = data[0];
const par = [0, 0];
const w = [0, 0];
for (let i = 2; i <= n; i++) {
  par.push(data[2 * i - 2]);
  w.push(data[2 * i - 1]);
}
console.log(String(leastWalk(n, data[1], par, w)));
