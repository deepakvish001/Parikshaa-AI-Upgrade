const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [island, rides] for the closest doctor island, or [-1, -1].
function nearestDoctor(n, u, v, s, d) {
  const ferry = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < u.length; i++) {
    ferry[u[i]].push(v[i]);
    ferry[v[i]].push(u[i]);
  }
  const rides = new Array(n + 1).fill(-1);
  rides[s] = 0;
  const order = [s];
  for (let head = 0; head < order.length; head++) {
    const x = order[head];
    for (const y of ferry[x])
      if (rides[y] < 0) {
        rides[y] = rides[x] + 1;
        order.push(y);
      }
  }
  let island = -1, count = -1;
  for (const c of d) {
    if (rides[c] < 0) continue;
    if (island < 0 || rides[c] < count || (rides[c] === count && c < island)) {
      island = c;
      count = rides[c];
    }
  }
  return [island, count];
}

const [n, m, s, k] = data;
const d = data.slice(4, 4 + k);
const u = [], v = [];
for (let i = 0; i < m; i++) {
  u.push(data[4 + k + 2 * i]);
  v.push(data[5 + k + 2 * i]);
}
const [island, count] = nearestDoctor(n, u, v, s, d);
console.log(island < 0 ? "-1" : island + " " + count);
