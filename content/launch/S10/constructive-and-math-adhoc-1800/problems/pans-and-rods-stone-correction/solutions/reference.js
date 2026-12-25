const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Rod j joins u[j] and v[j]. Pans are 1..n, d[0] belongs to pan 1.
// Return [work, x1, ..., xn], or [-1].
function fixPans(n, d, u, v) {
  const rods = Array.from({ length: n + 1 }, () => []);
  for (let j = 0; j < n; j++) {
    rods[u[j]].push(j);
    rods[v[j]].push(j);
  }
  const need = [0, ...d];
  const degree = rods.map((list) => list.length);
  const used = new Uint8Array(n);
  const x = new Array(n).fill(0);
  const stack = [];
  for (let i = 1; i <= n; i++) if (degree[i] === 1) stack.push(i);
  while (stack.length) {
    const pan = stack.pop();
    for (const j of rods[pan]) {
      if (used[j]) continue;
      used[j] = 1;
      const other = u[j] + v[j] - pan;
      x[j] = need[pan];
      need[other] -= need[pan];
      degree[pan] = 0;
      if (--degree[other] === 1) stack.push(other);
    }
  }
  let pan = 1;
  while (degree[pan] < 2) pan++;
  const cycle = [], order = [];
  while (pan) {
    let nxt = 0;
    for (const j of rods[pan]) {
      if (used[j]) continue;
      used[j] = 1;
      cycle.push(pan);
      order.push(j);
      nxt = u[j] + v[j] - pan;
      break;
    }
    pan = nxt;
  }
  const size = order.length;
  const base = new Array(size).fill(0);
  for (let i = 1; i < size; i++) base[i] = need[cycle[i]] - base[i - 1];
  let t;
  if (size % 2 === 1) {
    const twice = need[cycle[0]] - base[size - 1];
    if (twice % 2 !== 0) return [-1];
    t = twice / 2;
  } else {
    if (base[size - 1] !== need[cycle[0]]) return [-1];
    const wish = base.map((value, i) => (i % 2 === 0 ? -value : value)).sort((a, b) => a - b);
    t = wish[size >> 1];
  }
  for (let i = 0; i < size; i++) x[order[i]] = i % 2 === 0 ? base[i] + t : base[i] - t;
  let work = 0;
  for (const value of x) work += Math.abs(value);
  return [work, ...x];
}

const n = data[0];
const d = data.slice(1, n + 1);
const u = [], v = [];
for (let j = 0; j < n; j++) {
  u.push(data[n + 1 + 2 * j]);
  v.push(data[n + 2 + 2 * j]);
}
console.log(fixPans(n, d, u, v).join(" "));
