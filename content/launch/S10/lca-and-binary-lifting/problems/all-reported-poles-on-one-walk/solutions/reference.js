const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// lists is a list of pole lists. Return one boolean per list.
function onOneRoute(n, parent, lists) {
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
  const dist = (a, b) => {
    const total = depth[a] + depth[b];
    if (depth[a] < depth[b]) [a, b] = [b, a];
    const d = depth[a] - depth[b];
    for (let k = 0; k < levels; k++) if ((d >> k) & 1) a = up[k][a];
    if (a !== b) {
      for (let k = levels - 1; k >= 0; k--)
        if (up[k][a] !== up[k][b]) {
          a = up[k][a];
          b = up[k][b];
        }
      a = up[0][a];
    }
    return total - 2 * depth[a];
  };
  return lists.map((poles) => {
    let a = poles[0];
    for (const x of poles) if (depth[x] > depth[a]) a = x;
    let b = a;
    let length = 0;
    for (const x of poles) {
      const away = dist(a, x);
      if (away > length) {
        length = away;
        b = x;
      }
    }
    return poles.every((x) => dist(a, x) + dist(x, b) === length);
  });
}

const n = data[0];
const q = data[1];
const parent = [0, 0, ...data.slice(2, n + 1)];
let at = n + 1;
const lists = [];
for (let t = 0; t < q; t++) {
  const k = data[at];
  lists.push(data.slice(at + 1, at + 1 + k));
  at += k + 1;
}
console.log(onOneRoute(n, parent, lists).map((good) => (good ? "YES" : "NO")).join("\n"));
