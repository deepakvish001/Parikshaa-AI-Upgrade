const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[i] and mark[i] are for chamber i (index 0 unused). Return n answers.
function shortestPipes(n, parent, mark) {
  const far = 1e9;
  const depth = new Int32Array(n + 1);
  const best = new Array(n + 1).fill(far);
  const near = new Array(n + 1);
  for (let v = 1; v <= n; v++) {
    if (v > 1) depth[v] = depth[parent[v]] + 1;
    near[v] = new Map([[mark[v], depth[v]]]);
  }
  for (let v = n; v > 1; v--) {
    const p = parent[v];
    let big = near[p];
    let small = near[v];
    if (big.size < small.size) [big, small] = [small, big];
    let found = Math.min(best[p], best[v]);
    for (const [m, d] of small) {
      const there = big.get(m);
      if (there !== undefined) {
        found = Math.min(found, d + there - 2 * depth[p]);
        if (d < there) big.set(m, d);
      } else {
        big.set(m, d);
      }
    }
    best[p] = found;
    near[p] = big;
    near[v] = null;
  }
  return best.slice(1).map((b) => (b < far ? b : -1));
}

const n = data[0];
const mark = [0, ...data.slice(1, n + 1)];
const parent = [0, 0, ...data.slice(n + 1)];
console.log(shortestPipes(n, parent, mark).join(" "));
