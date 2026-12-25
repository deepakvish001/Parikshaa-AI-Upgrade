const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// streets holds [u, v]. Return the fewest new streets.
function newStreets(n, streets) {
  const root = new Int32Array(n + 1).map((_, x) => x);
  const find = (x) => {
    while (root[x] !== x) {
      root[x] = root[root[x]];
      x = root[x];
    }
    return x;
  };
  const balance = new Int32Array(n + 1), surplus = new Int32Array(n + 1), used = new Uint8Array(n + 1);
  for (const [u, v] of streets) {
    balance[u]++;
    balance[v]--;
    used[u] = 1;
    used[v] = 1;
    root[find(u)] = find(v);
  }
  for (let x = 1; x <= n; x++) if (balance[x] > 0) surplus[find(x)] += balance[x];
  let total = 0;
  for (let x = 1; x <= n; x++) if (used[x] && find(x) === x) total += surplus[x] > 0 ? surplus[x] : 1;
  return total - 1;
}

const [n, m] = data;
const streets = [];
for (let i = 0; i < m; i++) streets.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(String(newStreets(n, streets)));
