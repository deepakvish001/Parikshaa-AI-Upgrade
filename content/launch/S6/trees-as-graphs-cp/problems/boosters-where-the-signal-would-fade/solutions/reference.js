const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let at = 0;
const take = (k) => data.slice(at, (at += k));

function rootTree(n, root, u, v, w) {
  const g = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < n - 1; i++) {
    const c = w ? w[i] : 1;
    g[u[i]].push([v[i], c]);
    g[v[i]].push([u[i], c]);
  }
  const order = [root];
  const par = new Array(n + 1).fill(0);
  const up = new Array(n + 1).fill(0);
  for (let h = 0; h < order.length; h++) {
    const x = order[h];
    for (const [y, c] of g[x])
      if (y !== par[x]) {
        par[y] = x;
        up[y] = c;
        order.push(y);
      }
  }
  return { order, par, up };
}

function boosters(n, reach, u, v, w) {
  const { order, par, up } = rootTree(n, 1, u, v, w);
  const longest = new Int32Array(n + 1);
  const after = new Int32Array(n + 1);
  for (let i = 1; i < n; i++) {
    const x = order[i];
    longest[par[x]] = Math.max(longest[par[x]], up[x]);
  }
  let total = 0;
  for (const x of order) {
    let gone = x === 1 ? 0 : after[par[x]] + up[x];
    if (gone + longest[x] > reach) {
      total++;
      gone = 0;
    }
    after[x] = gone;
  }
  return total;
}

const [n, reach] = take(2);
const u = [];
const v = [];
const w = [];
for (let i = 0; i < n - 1; i++) {
  const [a, b, c] = take(3);
  u.push(a);
  v.push(b);
  w.push(c);
}
console.log(boosters(n, reach, u, v, w));
