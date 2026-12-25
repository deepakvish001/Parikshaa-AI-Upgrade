const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// corridor i joins u[i] and v[i] and is open from l[i] to r[i]. Return the number of minutes.
function longestStay(n, u, v, l, r) {
  const m = u.length;
  const order = Array.from({ length: m }, (_, i) => i).sort((a, b) => r[b] - r[a]);
  const group = new Int32Array(n + 1);
  const findRoot = (x) => {
    while (group[x] !== x) x = group[x] = group[group[x]];
    return x;
  };
  let best = 0;
  for (const start of new Set(l)) {
    for (let x = 0; x <= n; x++) group[x] = x;
    for (const i of order) {
      if (r[i] - start + 1 <= best) break;
      if (l[i] > start) continue;
      const a = findRoot(u[i]);
      group[a] = findRoot(v[i]);
      if (findRoot(1) === findRoot(n)) {
        best = r[i] - start + 1;
        break;
      }
    }
  }
  return best;
}

const n = data[0];
const m = data[1];
const u = [], v = [], l = [], r = [];
for (let i = 0; i < m; i++) {
  u.push(data[2 + 4 * i]);
  v.push(data[3 + 4 * i]);
  l.push(data[4 + 4 * i]);
  r.push(data[5 + 4 * i]);
}
console.log(longestStay(n, u, v, l, r));
