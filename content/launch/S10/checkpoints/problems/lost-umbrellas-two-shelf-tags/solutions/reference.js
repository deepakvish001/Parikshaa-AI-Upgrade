const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function root(parent, v) {
  while (parent[v] !== v) {
    parent[v] = parent[parent[v]];
    v = parent[v];
  }
  return v;
}
// Umbrella i goes to shelf a[i] or b[i]. Return the number of ways modulo 1000000007.
function countPlacings(m, a, b) {
  const parent = new Int32Array(m + 1);
  const shelves = new Int32Array(m + 1).fill(1);
  const items = new Int32Array(m + 1);
  const selfed = new Uint8Array(m + 1);
  for (let v = 0; v <= m; v++) parent[v] = v;
  for (let i = 0; i < a.length; i++) {
    let x = root(parent, a[i]);
    let y = root(parent, b[i]);
    if (x !== y) {
      if (shelves[x] < shelves[y]) [x, y] = [y, x];
      parent[y] = x;
      shelves[x] += shelves[y];
      items[x] += items[y];
      selfed[x] |= selfed[y];
    }
    items[x] += 1;
    if (a[i] === b[i]) selfed[x] = 1;
  }
  let ways = 1n;
  for (let v = 1; v <= m; v++) {
    if (root(parent, v) !== v) continue;
    if (items[v] > shelves[v]) return 0n;
    if (items[v] < shelves[v]) ways = (ways * BigInt(shelves[v])) % 1000000007n;
    else if (!selfed[v]) ways = (ways * 2n) % 1000000007n;
  }
  return ways;
}

const m = data[0];
const n = data[1];
const a = [];
const b = [];
for (let i = 0; i < n; i++) {
  a.push(data[2 + 2 * i]);
  b.push(data[3 + 2 * i]);
}
console.log(String(countPlacings(m, a, b)));
