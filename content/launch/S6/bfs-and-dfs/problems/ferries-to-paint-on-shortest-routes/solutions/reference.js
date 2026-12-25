const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the numbers of the ferries on some shortest route, in increasing order.
function ferriesToPaint(n, u, v, a, b) {
  const ferry = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < u.length; i++) {
    ferry[u[i]].push(v[i]);
    ferry[v[i]].push(u[i]);
  }
  const counts = (start) => {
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
    return rides;
  };
  const fromA = counts(a), toB = counts(b), paint = [];
  const total = fromA[b];
  if (total < 0) return paint;
  for (let i = 0; i < u.length; i++) {
    const x = u[i], y = v[i];
    if (fromA[x] < 0) continue;
    if (fromA[x] + 1 + toB[y] === total || fromA[y] + 1 + toB[x] === total) paint.push(i + 1);
  }
  return paint;
}

const [n, m, a, b] = data;
const u = [], v = [];
for (let i = 0; i < m; i++) {
  u.push(data[4 + 2 * i]);
  v.push(data[5 + 2 * i]);
}
const paint = ferriesToPaint(n, u, v, a, b);
console.log(paint.length);
if (paint.length) console.log(paint.join(" "));
