const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the chosen route from 1 to n, or an empty array.
function bookRoute(n, u, v) {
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
  if (rides[n] < 0) return [];
  const route = [n];
  while (route[route.length - 1] !== 1) {
    const x = route[route.length - 1];
    let back = n + 1;
    for (const y of ferry[x]) if (rides[y] === rides[x] - 1 && y < back) back = y;
    route.push(back);
  }
  return route.reverse();
}

const [n, m] = data;
const u = [], v = [];
for (let i = 0; i < m; i++) {
  u.push(data[2 + 2 * i]);
  v.push(data[3 + 2 * i]);
}
const route = bookRoute(n, u, v);
if (route.length === 0) console.log(-1);
else {
  console.log(route.length - 1);
  console.log(route.join(" "));
}
