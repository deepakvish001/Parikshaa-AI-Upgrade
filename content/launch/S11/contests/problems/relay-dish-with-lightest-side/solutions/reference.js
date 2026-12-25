const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// w[1..n] is the data, dish[s - 1] is "1" for a large dish. Return [s, strain].
function bestStation(n, w, dish, links) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of links) {
    near[u].push(v);
    near[v].push(u);
  }
  const parent = new Int32Array(n + 1);
  const order = [1];
  for (let h = 0; h < order.length; h++) {
    const x = order[h];
    for (const y of near[x])
      if (y !== parent[x]) {
        parent[y] = x;
        order.push(y);
      }
  }
  const total = w.reduce((s, d) => s + d, 0);
  const below = w.slice();
  const heavy = new Array(n + 1).fill(0);
  for (let i = n - 1; i > 0; i--) {
    const x = order[i];
    const p = parent[x];
    below[p] += below[x];
    heavy[p] = Math.max(heavy[p], below[x]);
  }
  let best = 0;
  let strain = -1;
  for (let s = 1; s <= n; s++) {
    if (dish[s - 1] !== "1") continue;
    const here = Math.max(heavy[s], total - below[s]);
    if (strain < 0 || here < strain) {
      best = s;
      strain = here;
    }
  }
  return [best, strain];
}

const n = Number(data[0]);
const w = [0];
for (let i = 1; i <= n; i++) w.push(Number(data[i]));
const dish = data[n + 1];
const links = [];
for (let i = 0; i < n - 1; i++) links.push([Number(data[n + 2 + 2 * i]), Number(data[n + 3 + 2 * i])]);
console.log(bestStation(n, w, dish, links).join(" "));
