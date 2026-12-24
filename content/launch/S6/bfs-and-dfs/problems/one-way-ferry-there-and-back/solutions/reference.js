const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// ferry i goes from u[i] to v[i]. Return the fewest rides there and back, or -1.
function roundTrip(n, u, v, t) {
  const ferry = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < u.length; i++) ferry[u[i]].push(v[i]);
  const fewest = (start, goal) => {
    const rides = new Array(n + 1).fill(-1);
    rides[start] = 0;
    const order = [start];
    for (let head = 0; head < order.length; head++) {
      const x = order[head];
      for (const y of ferry[x])
        if (rides[y] < 0) {
          rides[y] = rides[x] + 1;
          order.push(y);
        }
    }
    return rides[goal];
  };
  const go = fewest(1, t);
  const back = fewest(t, 1);
  return go < 0 || back < 0 ? -1 : go + back;
}

const [n, m, t] = data;
const u = [], v = [];
for (let i = 0; i < m; i++) {
  u.push(data[3 + 2 * i]);
  v.push(data[4 + 2 * i]);
}
console.log(roundTrip(n, u, v, t));
