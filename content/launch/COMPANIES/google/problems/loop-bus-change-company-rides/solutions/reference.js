const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// routes[i] = [company, stops]. Return the smallest number of rides, or -1.
function minRides(n, routes) {
  if (n === 1) return 0;
  const through = Array.from({ length: n + 1 }, () => []);
  routes.forEach(([, stops], i) => {
    for (const s of stops) through[s].push(i);
  });
  const used = new Uint8Array(routes.length);
  const twice = new Uint8Array(n + 1);
  const first = new Int32Array(n + 1).fill(-1);
  first[1] = 0;
  const queue = [[1, 0, 0]];
  for (let head = 0; head < queue.length; head++) {
    const [stop, last, rides] = queue[head];
    for (const i of through[stop]) {
      const [company, stops] = routes[i];
      if (used[i] || company === last) continue;
      used[i] = 1;
      for (const s of stops) {
        if (s === n) return rides + 1;
        if (first[s] < 0) first[s] = company;
        else if (!twice[s] && first[s] !== company) twice[s] = 1;
        else continue;
        queue.push([s, company, rides + 1]);
      }
    }
  }
  return -1;
}

const [n, m] = data;
const routes = [];
let at = 2;
for (let i = 0; i < m; i++) {
  const company = data[at];
  const size = data[at + 1];
  routes.push([company, data.slice(at + 2, at + 2 + size)]);
  at += 2 + size;
}
console.log(minRides(n, routes));
