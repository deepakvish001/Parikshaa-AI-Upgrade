const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// The ferry u[i] -> v[i] is cancelled. Return [D, islands at D, islands not reached].
function farthestIslands(n, u, v, s) {
  const off = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < u.length; i++) off[u[i]].push(v[i]);
  const rides = new Int32Array(n + 1);
  const mark = new Int32Array(n + 1);
  let waiting = [];
  for (let c = 1; c <= n; c++) if (c !== s) waiting.push(c);
  const order = [s];
  for (let head = 0; head < order.length; head++) {
    const x = order[head];
    for (const y of off[x]) mark[y] = x;
    const left = [];
    for (const y of waiting) {
      if (mark[y] === x) left.push(y);
      else {
        rides[y] = rides[x] + 1;
        order.push(y);
      }
    }
    waiting = left;
  }
  const top = rides[order[order.length - 1]];
  const atTop = order.filter((x) => rides[x] === top).length;
  return [top, atTop, n - order.length];
}

const [n, m, s] = data;
const u = [], v = [];
for (let i = 0; i < m; i++) {
  u.push(data[3 + 2 * i]);
  v.push(data[4 + 2 * i]);
}
console.log(farthestIslands(n, u, v, s).join(" "));
