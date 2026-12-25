const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

let depthOf;
let up;
function lca(x, y) {
  if (depthOf[x] < depthOf[y]) [x, y] = [y, x];
  for (let level = 0, gap = depthOf[x] - depthOf[y]; gap > 0; level++, gap >>= 1) {
    if (gap & 1) x = up[level][x];
  }
  if (x === y) return x;
  for (let level = 15; level >= 0; level--) {
    if (up[level][x] !== up[level][y]) {
      x = up[level][x];
      y = up[level][y];
    }
  }
  return up[0][x];
}
const dist = (x, y) => depthOf[x] + depthOf[y] - 2 * depthOf[lca(x, y)];
function joinPoint(x, y, z) {
  let best = lca(x, y);
  for (const other of [lca(x, z), lca(y, z)]) if (depthOf[other] > depthOf[best]) best = other;
  return best;
}
// parent[i] for landings 2..n. Night j: Aman a[j] -> b[j] from s[j], Bina c[j] -> d[j] from t[j]. Return q answers.
function meetTimes(n, parent, q, a, b, s, c, d, t) {
  depthOf = new Int32Array(n + 1);
  up = Array.from({ length: 16 }, () => new Int32Array(n + 1));
  up[0][1] = 1;
  for (let i = 2; i <= n; i++) {
    up[0][i] = parent[i];
    depthOf[i] = depthOf[parent[i]] + 1;
  }
  for (let level = 1; level < 16; level++) {
    for (let i = 1; i <= n; i++) up[level][i] = up[level - 1][up[level - 1][i]];
  }
  const answers = [];
  for (let j = 0; j < q; j++) {
    const u = a[j];
    const v = b[j];
    const x = joinPoint(u, v, c[j]);
    const y = joinPoint(u, v, d[j]);
    let meet = -1;
    if (x !== y || dist(c[j], x) + dist(x, d[j]) === dist(c[j], d[j])) {
      const toX = dist(u, x);
      const toY = dist(u, y);
      const bina = t[j] + dist(c[j], x);
      if (toX < toY) {
        if (s[j] + toX === bina) meet = 2 * bina;
      } else {
        const aman = s[j] + toY;
        const length = toX - toY;
        if (Math.abs(aman - bina) <= length) meet = aman + bina + length;
      }
    }
    answers.push(meet);
  }
  return answers;
}

const n = data[0];
const q = data[1];
const parent = [0, 0, ...data.slice(2, n + 1)];
const night = [[], [], [], [], [], []];
for (let j = 0; j < q; j++) {
  for (let k = 0; k < 6; k++) night[k].push(data[n + 1 + 6 * j + k]);
}
console.log(meetTimes(n, parent, q, ...night).join("\n"));
