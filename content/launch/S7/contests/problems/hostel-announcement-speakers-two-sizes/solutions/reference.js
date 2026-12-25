const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function cheapestSpeakers(n, p, q, corridors) {
  const near = [];
  for (let i = 0; i <= n; i++) near.push([]);
  for (const [u, v] of corridors) {
    near[u].push(v);
    near[v].push(u);
  }
  const up = new Int32Array(n + 1);
  const order = [1];
  for (let i = 0; i < order.length; i++) {
    const x = order[i];
    for (const y of near[x]) {
      if (y !== up[x]) {
        up[y] = x;
        order.push(y);
      }
    }
  }
  const state = new Array(n + 1);
  for (let i = n - 1; i >= 0; i--) {
    const x = order[i];
    let only = 0;
    let heard = Infinity;
    let quiet = 0;
    let quietGot = Infinity;
    let none4 = 0;
    let got4 = Infinity;
    let anySmall = 0;
    let anyBig = 0;
    for (const y of near[x]) {
      if (y === up[x]) continue;
      const [a, b, c, d, e] = state[y];
      heard = Math.min(heard + Math.min(c, d), only + d);
      only += c;
      quietGot = Math.min(quietGot + Math.min(b, c, d), quiet + b);
      quiet += Math.min(c, d);
      got4 = Math.min(got4 + Math.min(b, c, d, e), none4 + e);
      none4 += Math.min(b, c, d);
      anySmall += Math.min(b, c, d, e);
      anyBig += Math.min(a, b, c, d, e);
    }
    state[x] = [quietGot, only, heard, Math.min(anySmall + p[x], got4), anyBig + q[x]];
  }
  return Math.min(state[1][2], state[1][3], state[1][4]);
}

const n = data[0];
const p = [0].concat(data.slice(1, n + 1));
const q = [0].concat(data.slice(n + 1, 2 * n + 1));
const corridors = [];
for (let i = 0; i < n - 1; i++) corridors.push([data[2 * n + 1 + 2 * i], data[2 * n + 2 + 2 * i]]);
console.log(String(cheapestSpeakers(n, p, q, corridors)));
