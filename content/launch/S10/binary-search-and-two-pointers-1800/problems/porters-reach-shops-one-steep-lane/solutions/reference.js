const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function leastStamina(n, p, a, b, lanes) {
  const root = new Int32Array(n);
  const porters = new Float64Array(n);
  const wanted = new Float64Array(n);
  const find = (x) => {
    while (root[x] !== x) x = root[x] = root[root[x]];
    return x;
  };
  const delivered = (x) => {
    for (let i = 0; i < n; i++) { root[i] = i; porters[i] = 0; wanted[i] = 0; }
    for (const [u, v, s] of lanes) if (s <= x) root[find(u - 1)] = find(v - 1);
    for (let i = 0; i < n; i++) {
      porters[find(i)] += a[i];
      wanted[find(i)] += b[i];
    }
    let total = 0, gain = 0;
    for (let i = 0; i < n; i++) total += Math.min(porters[i], wanted[i]);
    for (const [u, v] of lanes) {
      const g = find(u - 1), h = find(v - 1);
      if (g === h) continue;
      const more = Math.min(porters[g] + porters[h], wanted[g] + wanted[h]) - Math.min(porters[g], wanted[g]) - Math.min(porters[h], wanted[h]);
      gain = Math.max(gain, more);
    }
    return total + gain;
  };
  const values = [0, ...lanes.map((l) => l[2])].sort((x, y) => x - y);
  let low = 0, high = values.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (delivered(values[mid]) >= p) high = mid;
    else low = mid + 1;
  }
  return low < values.length ? values[low] : -1;
}

const n = data[0], m = data[1], p = data[2];
const lanes = [];
for (let j = 0, at = 3 + 2 * n; j < m; j++, at += 3) lanes.push([data[at], data[at + 1], data[at + 2]]);
console.log(leastStamina(n, p, data.slice(3, 3 + n), data.slice(3 + n, 3 + 2 * n), lanes));
