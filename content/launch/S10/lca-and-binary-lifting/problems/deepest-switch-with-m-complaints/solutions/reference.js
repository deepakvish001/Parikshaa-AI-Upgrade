const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// days is a list of [m, points]. Return one point per day.
function deepestSwitch(n, parent, days) {
  let levels = 1;
  while (1 << levels <= n) levels++;
  const up = [new Int32Array(n + 1)];
  const depth = new Int32Array(n + 1);
  const size = new Int32Array(n + 1).fill(1);
  const order = new Int32Array(n + 1);
  const free = new Int32Array(n + 1);
  up[0][1] = 1;
  for (let i = 2; i <= n; i++) {
    up[0][i] = parent[i];
    depth[i] = depth[parent[i]] + 1;
  }
  for (let i = n; i >= 2; i--) size[parent[i]] += size[i];
  free[1] = 1;
  for (let i = 2; i <= n; i++) {
    order[i] = free[parent[i]];
    free[parent[i]] += size[i];
    free[i] = order[i] + 1;
  }
  for (let k = 1; k < levels; k++) {
    up.push(new Int32Array(n + 1));
    for (let i = 1; i <= n; i++) up[k][i] = up[k - 1][up[k - 1][i]];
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
  return days.map(([m, points]) => {
    const line = [...points].sort((a, b) => order[a] - order[b]);
    let best = 1;
    for (let i = 0; i + m <= line.length; i++) {
      const top = meet(line[i], line[i + m - 1]);
      if (depth[top] > depth[best] || (depth[top] === depth[best] && top < best)) best = top;
    }
    return best;
  });
}

const n = data[0];
const q = data[1];
const parent = [0, 0, ...data.slice(2, n + 1)];
let at = n + 1;
const days = [];
for (let t = 0; t < q; t++) {
  const k = data[at];
  days.push([data[at + 1], data.slice(at + 2, at + 2 + k)]);
  at += k + 2;
}
console.log(deepestSwitch(n, parent, days).join("\n"));
