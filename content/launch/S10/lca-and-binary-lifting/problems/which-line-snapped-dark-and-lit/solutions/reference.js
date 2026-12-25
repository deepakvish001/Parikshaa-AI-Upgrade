const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// reports is a list of [dark, lit]. Return one count per report.
function suspectLines(n, parent, reports) {
  let levels = 1;
  while (1 << levels <= n) levels++;
  const up = [new Int32Array(n + 1)];
  const depth = new Int32Array(n + 1);
  up[0][1] = 1;
  for (let i = 2; i <= n; i++) {
    up[0][i] = parent[i];
    depth[i] = depth[parent[i]] + 1;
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
  return reports.map(([dark, lit]) => {
    let top = dark[0];
    for (const pole of dark) top = meet(top, pole);
    let safe = 0;
    for (const pole of lit) safe = Math.max(safe, depth[meet(top, pole)]);
    return depth[top] - safe;
  });
}

const n = data[0];
const q = data[1];
const parent = [0, 0, ...data.slice(2, n + 1)];
let at = n + 1;
const reports = [];
for (let t = 0; t < q; t++) {
  const k = data[at];
  const m = data[at + 1];
  at += 2;
  reports.push([data.slice(at, at + k), data.slice(at + k, at + k + m)]);
  at += k + m;
}
console.log(suspectLines(n, parent, reports).join("\n"));
