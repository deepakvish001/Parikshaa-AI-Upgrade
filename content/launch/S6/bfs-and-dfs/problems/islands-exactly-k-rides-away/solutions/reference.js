const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return how many islands need exactly k rides from island s.
function islandsAtRides(n, u, v, s, k) {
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
  return order.filter((x) => rides[x] === k).length;
}

const [n, m, s, k] = data;
const u = [], v = [];
for (let i = 0; i < m; i++) {
  u.push(data[4 + 2 * i]);
  v.push(data[5 + 2 * i]);
}
console.log(islandsAtRides(n, u, v, s, k));
