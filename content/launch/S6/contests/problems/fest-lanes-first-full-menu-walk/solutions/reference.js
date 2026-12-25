const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function root(up, x) {
  while (up[x] !== x) {
    up[x] = up[up[x]];
    x = up[x];
  }
  return x;
}
// kind[i] for stalls 1..n, lane j joins a[j] and b[j] (j = 0..m-1). Return the number of opened lanes or -1.
function firstLane(n, k, m, kind, a, b) {
  if (k === 1) return 0;
  const up = new Int32Array(n + 1);
  const sold = new Array(n + 1);
  for (let i = 1; i <= n; i++) {
    up[i] = i;
    sold[i] = new Set([kind[i]]);
  }
  for (let j = 0; j < m; j++) {
    let x = root(up, a[j]);
    let y = root(up, b[j]);
    if (x === y) continue;
    if (sold[x].size < sold[y].size) [x, y] = [y, x];
    up[y] = x;
    for (const food of sold[y]) sold[x].add(food);
    sold[y] = null;
    if (sold[x].size === k) return j + 1;
  }
  return -1;
}

const [n, k, m] = data;
const kind = [0, ...data.slice(3, 3 + n)];
const a = [];
const b = [];
for (let j = 0; j < m; j++) {
  a.push(data[3 + n + 2 * j]);
  b.push(data[4 + n + 2 * j]);
}
console.log(firstLane(n, k, m, kind, a, b));
