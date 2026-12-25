const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Track i joins u[i] and v[i]; a[i] for one terminal end, b[i] for two. Return n + 1 numbers.
function terminalEarnings(n, u, v, a, b) {
  const adj = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < n - 1; i++) {
    adj[u[i]].push([v[i], i]);
    adj[v[i]].push([u[i], i]);
  }
  const parent = new Int32Array(n + 1);
  const edge = new Int32Array(n + 1);
  const order = [1];
  for (let at = 0; at < order.length; at++) {
    const x = order[at];
    for (const [y, i] of adj[x])
      if (y !== parent[x]) {
        parent[y] = x;
        edge[y] = i;
        order.push(y);
      }
  }
  const off = Array.from({ length: n + 1 }, () => [0, -Infinity]);
  const on = Array.from({ length: n + 1 }, () => [-Infinity, 0]);
  for (let at = n - 1; at >= 1; at--) {
    const c = order[at];
    const p = parent[c];
    const one = a[edge[c]];
    const two = b[edge[c]];
    const m = off[c].length;
    const h = off[p].length;
    const belowOff = new Float64Array(m);
    const belowOn = new Float64Array(m);
    for (let j = 0; j < m; j++) {
      belowOff[j] = Math.max(off[c][j], on[c][j] + one);
      belowOn[j] = Math.max(off[c][j] + one, on[c][j] + two);
    }
    const newOff = new Float64Array(h + m - 1).fill(-Infinity);
    const newOn = new Float64Array(h + m - 1).fill(-Infinity);
    for (let i = 0; i < h; i++)
      for (let j = 0; j < m; j++) {
        const x = off[p][i] + belowOff[j];
        const y = on[p][i] + belowOn[j];
        if (x > newOff[i + j]) newOff[i + j] = x;
        if (y > newOn[i + j]) newOn[i + j] = y;
      }
    off[p] = newOff;
    on[p] = newOn;
    off[c] = null;
    on[c] = null;
  }
  const answer = [];
  for (let k = 0; k <= n; k++) answer.push(Math.max(off[1][k], on[1][k]));
  return answer;
}

const n = data[0];
const u = [];
const v = [];
const a = [];
const b = [];
for (let at = 1; at + 3 < data.length; at += 4) {
  u.push(data[at]);
  v.push(data[at + 1]);
  a.push(data[at + 2]);
  b.push(data[at + 3]);
}
console.log(terminalEarnings(n, u, v, a, b).join(" "));
