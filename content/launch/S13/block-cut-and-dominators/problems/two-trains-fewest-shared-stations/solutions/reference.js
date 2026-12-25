const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let at = 0;
const next = () => data[at++];

// link i goes from u[i] to v[i]. Return the sum over all pairs.
function sharedStations(n, u, v) {
  const out = Array.from({ length: n + 1 }, () => []);
  const waiting = new Int32Array(n + 1), gate = new Int32Array(n + 1), depth = new Int32Array(n + 1);
  const jump = new Int32Array(n + 1).fill(1);
  for (let i = 0; i < u.length; i++) {
    out[u[i]].push(v[i]);
    waiting[v[i]]++;
  }
  const meet = (a, b) => {
    if (depth[a] < depth[b]) [a, b] = [b, a];
    while (depth[a] > depth[b]) a = depth[jump[a]] >= depth[b] ? jump[a] : gate[a];
    while (a !== b) {
      if (jump[a] !== jump[b]) {
        a = jump[a];
        b = jump[b];
      } else {
        a = gate[a];
        b = gate[b];
      }
    }
    return a;
  };
  const order = [1];
  for (let i = 0; i < order.length; i++) {
    const s = order[i];
    if (s !== 1) {
      const p = gate[s], q = jump[p];
      depth[s] = depth[p] + 1;
      jump[s] = depth[p] - depth[q] === depth[q] - depth[jump[q]] ? jump[q] : p;
    }
    for (const x of out[s]) {
      gate[x] = gate[x] === 0 ? s : meet(gate[x], s);
      if (--waiting[x] === 0) order.push(x);
    }
  }
  const size = new Float64Array(n + 1).fill(1);
  let total = 0;
  for (let i = n - 1; i > 0; i--) {
    const s = order[i];
    size[gate[s]] += size[s];
    total += (size[s] * (size[s] - 1)) / 2;
  }
  return total;
}

const n = next(), m = next();
const u = [], v = [];
for (let i = 0; i < m; i++) {
  u.push(next());
  v.push(next());
}
console.log(sharedStations(n, u, v));
