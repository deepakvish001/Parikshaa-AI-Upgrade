const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the fewest rides from island 1 to island t, or -1.
function fewestRides(n, u, v, t) {
  const ferry = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < u.length; i++) {
    ferry[u[i]].push(v[i]);
    ferry[v[i]].push(u[i]);
  }
  const rides = new Array(n + 1).fill(-1);
  rides[1] = 0;
  const order = [1];
  for (let head = 0; head < order.length; head++) {
    const x = order[head];
    for (const y of ferry[x])
      if (rides[y] < 0) {
        rides[y] = rides[x] + 1;
        order.push(y);
      }
  }
  return rides[t];
}

const [n, m, t] = data;
const u = [], v = [];
for (let i = 0; i < m; i++) {
  u.push(data[3 + 2 * i]);
  v.push(data[4 + 2 * i]);
}
console.log(fewestRides(n, u, v, t));
