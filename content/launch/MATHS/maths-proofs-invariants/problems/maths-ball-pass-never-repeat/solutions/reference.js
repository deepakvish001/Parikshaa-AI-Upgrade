const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// paths[i] is [u, v]. Return [count, smallest], or [0, 0].
function winningStalls(n, paths) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of paths) {
    near[u].push(v);
    near[v].push(u);
  }
  const parent = new Int32Array(n + 1);
  const order = [1];
  for (let k = 0; k < order.length; k++) {
    const v = order[k];
    for (const w of near[v])
      if (w !== parent[v]) {
        parent[w] = v;
        order.push(w);
      }
  }
  const good = new Int32Array(n + 1);
  for (let k = n - 1; k > 0; k--) {
    const v = order[k];
    good[parent[v]] += good[v] === 0 ? 1 : 0;
  }
  const below = good.slice();
  for (let k = 1; k < n; k++) {
    const v = order[k];
    const others = good[parent[v]] - (below[v] === 0 ? 1 : 0);
    good[v] += others === 0 ? 1 : 0;
  }
  let total = 0;
  let first = 0;
  for (let s = 1; s <= n; s++)
    if (good[s]) {
      total++;
      if (!first) first = s;
    }
  return [total, first];
}

const paths = [];
for (let i = 0; i + 1 < data[0]; i++) paths.push([data[1 + 2 * i], data[2 + 2 * i]]);
console.log(winningStalls(data[0], paths).join(" "));
