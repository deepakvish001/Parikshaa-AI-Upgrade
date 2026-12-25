const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// changes holds [t, k, c]. Return one number for each change.
function emptySeats(n, m, a, b, changes) {
  const atLeast = new Int32Array(n + 2), members = new Int32Array(m + 2);
  for (const x of b) atLeast[x]++;
  for (let v = n; v >= 0; v--) atLeast[v] += atLeast[v + 1];
  for (const x of a) members[x]++;
  for (let v = m; v >= 0; v--) members[v] += members[v + 1];
  let size = 1;
  while (size < m) size *= 2;
  const best = new Float64Array(2 * size).fill(-1e18), lazy = new Float64Array(2 * size);
  const order = Int32Array.from(b).sort().reverse();
  let shortfall = 0;
  for (let t = 1; t <= m; t++) {
    shortfall += order[t - 1] - members[t];
    best[size + t - 1] = shortfall;
  }
  for (let node = size - 1; node > 0; node--) best[node] = Math.max(best[2 * node], best[2 * node + 1]);
  const addFrom = (t, c) => {
    let node = size + t - 1;
    best[node] += c;
    lazy[node] += c;
    while (node > 1) {
      if (!(node & 1)) {
        best[node + 1] += c;
        lazy[node + 1] += c;
      }
      node >>= 1;
      best[node] = Math.max(best[2 * node], best[2 * node + 1]) + lazy[node];
    }
  };
  return changes.map(([kind, at, c]) => {
    const k = at - 1;
    if (kind === 1) {
      const old = a[k];
      a[k] = old + c;
      addFrom(c > 0 ? old + 1 : old, -c);
    } else {
      const old = b[k];
      b[k] = old + c;
      const t = c > 0 ? atLeast[old + 1]++ + 1 : atLeast[old]--;
      addFrom(t, c);
    }
    return Math.max(0, best[1]);
  });
}

const [n, m, q] = data;
const a = data.slice(3, 3 + n), b = data.slice(3 + n, 3 + n + m);
const changes = [];
for (let x = 0; x < q; x++) changes.push(data.slice(3 + n + m + 3 * x, 6 + n + m + 3 * x));
console.log(emptySeats(n, m, a, b, changes).join("\n"));
