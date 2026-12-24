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

function longestTest(n, u, v, w, old) {
  const code = w.map((c, i) => 2 * c + old[i]);
  const { order, par, up } = rootTree(n, 1, u, v, code);
  const none = new Int32Array(n + 1);
  const one = new Int32Array(n + 1);
  let best = 0;
  for (let i = n - 1; i > 0; i--) {
    const x = order[i];
    const p = par[x];
    const length = up[x] >> 1;
    let a = 0;
    let b = none[x] + length;
    if (up[x] % 2 === 0) {
      a = b;
      b = one[x] + length;
    }
    best = Math.max(best, one[p] + a, none[p] + b, b, one[p]);
    none[p] = Math.max(none[p], a);
    one[p] = Math.max(one[p], a, b);
  }
  return Math.max(best, one[1]);
}

const [n] = take(1);
const u = [];
const v = [];
const w = [];
const old = [];
for (let i = 0; i < n - 1; i++) {
  const [a, b, c, d] = take(4);
  u.push(a);
  v.push(b);
  w.push(c);
  old.push(d);
}
console.log(longestTest(n, u, v, w, old));
