const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// routes[e] = [u, v]. Return a string of 'R' and 'W', one letter for each route.
function paintFlags(n, routes) {
  const m = routes.length;
  const near = Array.from({ length: n + 1 }, () => []);
  routes.forEach(([u, v], e) => {
    near[u].push([v, e]);
    near[v].push([u, e]);
  });
  const degree = near.map((row) => row.length);
  let total = m;
  for (let v = 1; v <= n; v++) {
    if (degree[v] % 2 === 0) continue;
    near[0].push([v, total]);
    near[v].push([0, total]);
    total++;
  }
  const order = [0];
  for (let v = 1; v <= n; v++) if (degree[v] >= 4) order.push(v);
  for (let v = 1; v <= n; v++) order.push(v);
  const used = new Uint8Array(total);
  const spot = new Int32Array(n + 1);
  const colour = new Array(m).fill("R");
  for (const start of order) {
    const stack = [[start, -1]];
    const tour = [];
    while (stack.length) {
      const v = stack[stack.length - 1][0];
      const row = near[v];
      while (spot[v] < row.length && used[row[spot[v]][1]]) spot[v]++;
      if (spot[v] < row.length) {
        const [to, e] = row[spot[v]];
        used[e] = 1;
        stack.push([to, e]);
      } else {
        const e = stack.pop()[1];
        if (e >= 0) tour.push(e);
      }
    }
    tour.forEach((e, i) => { if (e < m) colour[e] = "RW"[i % 2]; });
  }
  return colour.join("");
}

const n = data[0], m = data[1];
const routes = [];
for (let i = 0; i < m; i++) routes.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(paintFlags(n, routes));
