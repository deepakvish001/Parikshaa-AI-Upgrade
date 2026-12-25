const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// edges holds pairs [u, v]. Return the best stops in increasing order.
function bestDepots(n, edges) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of edges) {
    near[u].push(v);
    near[v].push(u);
  }
  const degree = near.map((x) => x.length);
  let layer = [];
  for (let v = 1; v <= n; v++) if (degree[v] <= 1) layer.push(v);
  let remain = n;
  while (remain > 2) {
    remain -= layer.length;
    const following = [];
    for (const v of layer) {
      for (const u of near[v]) {
        if (--degree[u] === 1) following.push(u);
      }
    }
    layer = following;
  }
  return layer.sort((a, b) => a - b);
}

const n = data[0];
const edges = [];
for (let i = 0; i < n - 1; i++) edges.push([data[2 * i + 1], data[2 * i + 2]]);
console.log(bestDepots(n, edges).join(" "));
