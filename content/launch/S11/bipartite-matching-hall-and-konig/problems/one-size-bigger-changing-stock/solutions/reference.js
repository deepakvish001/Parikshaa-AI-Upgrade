const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// changes[i] = [s, x, y]: size s now has x actors and y costumes. Return one number per change.
function leftUndressed(n, p, c, changes) {
  let half = 1;
  while (half < n) half *= 2;
  const add = new Float64Array(2 * half);
  const low = new Float64Array(2 * half);
  const high = new Float64Array(2 * half);
  const lost = new Float64Array(2 * half);
  const edge = new Float64Array(2 * half);
  const within = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);
  const leaf = (i, people, stock) => {
    add[i] = people - stock;
    high[i] = people;
    lost[i] = Math.max(0, people - stock);
    edge[i] = Math.max(0, stock - people);
  };
  const join = (i) => {
    const a = 2 * i;
    const b = a + 1;
    const mid = within(add[a], low[a], high[a]);
    const start = Math.min(mid, edge[b]);
    const top = Math.min(high[a], edge[b]);
    lost[i] = lost[a] + lost[b] - start;
    edge[i] = edge[a] + top - start;
    add[i] = add[a] + add[b];
    low[i] = within(low[a] + add[b], low[b], high[b]);
    high[i] = within(high[a] + add[b], low[b], high[b]);
  };
  for (let i = 0; i < n; i++) leaf(half + i, p[i], c[i]);
  for (let i = half - 1; i > 0; i--) join(i);
  return changes.map(([s, x, y]) => {
    let i = half + s - 1;
    leaf(i, x, y);
    for (i >>= 1; i > 0; i >>= 1) join(i);
    return lost[1];
  });
}

const [n, q] = data;
const p = data.slice(2, 2 + n);
const c = data.slice(2 + n, 2 + 2 * n);
const changes = [];
for (let i = 0; i < q; i++) changes.push(data.slice(2 + 2 * n + 3 * i, 5 + 2 * n + 3 * i));
console.log(leftUndressed(n, p, c, changes).join("\n"));
