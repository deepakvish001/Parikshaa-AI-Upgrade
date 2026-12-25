const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Sari i has border colours u[i], v[i] and fabric f[i]. Return the ring (1-based) or [].
function borderRing(n, u, v, f) {
  // TODO: your code here
  return [];
}

const n = data[0];
const m = data[1];
const u = [];
const v = [];
const f = [];
for (let i = 0; i < m; i++) {
  u.push(data[2 + 3 * i]);
  v.push(data[3 + 3 * i]);
  f.push(data[4 + 3 * i]);
}
// solve and print
