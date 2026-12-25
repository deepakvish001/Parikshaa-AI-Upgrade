const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// change[i] belongs to the line above pole i. Each trip is [u, v]. Return one number per trip.
function startCharge(n, parent, change, trips) {
  let levels = 1;
  while (1 << levels <= n) levels++;
  const up = [new Int32Array(n + 1)];
  const total = [new Float64Array(n + 1)];
  const lowest = [new Float64Array(n + 1)];
  const highest = [new Float64Array(n + 1)];
  const depth = new Int32Array(n + 1);
  up[0][1] = 1;
  for (let i = 2; i <= n; i++) {
    up[0][i] = parent[i];
    total[0][i] = change[i];
    lowest[0][i] = Math.min(0, change[i]);
    highest[0][i] = Math.max(0, change[i]);
    depth[i] = depth[parent[i]] + 1;
  }
  for (let k = 1; k < levels; k++) {
    up.push(new Int32Array(n + 1));
    total.push(new Float64Array(n + 1));
    lowest.push(new Float64Array(n + 1));
    highest.push(new Float64Array(n + 1));
    for (let i = 1; i <= n; i++) {
      const mid = up[k - 1][i];
      const s = total[k - 1][i];
      up[k][i] = up[k - 1][mid];
      total[k][i] = s + total[k - 1][mid];
      lowest[k][i] = Math.min(lowest[k - 1][i], s + lowest[k - 1][mid]);
      highest[k][i] = Math.max(highest[k - 1][i], s + highest[k - 1][mid]);
    }
  }
  const meet = (a, b) => {
    if (depth[a] < depth[b]) [a, b] = [b, a];
    const d = depth[a] - depth[b];
    for (let k = 0; k < levels; k++) if ((d >> k) & 1) a = up[k][a];
    if (a === b) return a;
    for (let k = levels - 1; k >= 0; k--)
      if (up[k][a] !== up[k][b]) {
        a = up[k][a];
        b = up[k][b];
      }
    return up[0][a];
  };
  const climb = (x, steps) => {
    let sum = 0;
    let low = 0;
    let high = 0;
    for (let k = 0; k < levels; k++)
      if ((steps >> k) & 1) {
        low = Math.min(low, sum + lowest[k][x]);
        high = Math.max(high, sum + highest[k][x]);
        sum += total[k][x];
        x = up[k][x];
      }
    return [sum, low, high];
  };
  return trips.map(([u, v]) => {
    const top = meet(u, v);
    const first = climb(u, depth[u] - depth[top]);
    const second = climb(v, depth[v] - depth[top]);
    return 0 - Math.min(first[1], first[0] + second[0] - second[2]);
  });
}

const n = data[0];
const q = data[1];
const parent = [0, 0, ...data.slice(2, n + 1)];
const change = [0, 0, ...data.slice(n + 1, 2 * n)];
let at = Math.max(2, 2 * n);
const trips = [];
for (let t = 0; t < q; t++, at += 2) trips.push([data[at], data[at + 1]]);
console.log(startCharge(n, parent, change, trips).join("\n"));
