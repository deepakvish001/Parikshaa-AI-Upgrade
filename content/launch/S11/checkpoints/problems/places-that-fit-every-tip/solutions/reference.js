const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Lane j joins a[j] and b[j]; tip i says crossing v[i] is d[i] minutes away. Return [count, smallest].
function fittingPlaces(n, a, b, v, d) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (let j = 0; j < a.length; j++) {
    near[a[j]].push(b[j]);
    near[b[j]].push(a[j]);
  }
  const far = 1000000000;
  const top = new Int32Array(n + 1).fill(-far);
  const second = new Int32Array(n + 1).fill(-far);
  const low = new Int32Array(n + 1).fill(far);
  for (let i = 0; i < v.length; i++) {
    top[v[i]] = Math.max(top[v[i]], -d[i]);
    low[v[i]] = Math.min(low[v[i]], -d[i]);
  }
  const parent = new Int32Array(n + 1);
  const order = [1];
  for (let h = 0; h < order.length; h++) {
    const x = order[h];
    for (const y of near[x])
      if (y !== parent[x]) {
        parent[y] = x;
        order.push(y);
      }
  }
  const down = top.slice();
  for (let h = n - 1; h > 0; h--) {
    const x = order[h];
    const p = parent[x];
    const value = down[x] + 1;
    if (value > down[p]) {
      second[p] = down[p];
      down[p] = value;
    } else if (value > second[p]) second[p] = value;
    low[p] = Math.min(low[p], low[x] + 1);
  }
  const best = down.slice();
  for (let h = 1; h < n; h++) {
    const x = order[h];
    const p = parent[x];
    const other = (down[p] === down[x] + 1 ? second[p] : down[p]) + 1;
    if (other > best[x]) {
      second[x] = best[x];
      best[x] = other;
    } else if (other > second[x]) second[x] = other;
    down[x] = best[x];
    low[x] = Math.min(low[x], low[p] + 1);
  }
  let total = 0;
  let first = 0;
  for (let x = 1; x <= n; x++)
    if (best[x] === 0 && low[x] === 0) {
      total++;
      if (first === 0) first = x;
    }
  return [total, first];
}

const n = data[0];
const k = data[1];
const a = [];
const b = [];
const v = [];
const d = [];
let at = 2;
for (let j = 0; j < n - 1; j++) {
  a.push(data[at++]);
  b.push(data[at++]);
}
for (let i = 0; i < k; i++) {
  v.push(data[at++]);
  d.push(data[at++]);
}
console.log(fittingPlaces(n, a, b, v, d).join(" "));
