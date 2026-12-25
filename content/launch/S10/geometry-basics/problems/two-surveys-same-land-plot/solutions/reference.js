const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function normal(x, y) {
  const k = x.length;
  const found = [];
  for (let i = 0; i < k; i++) {
    const h = (i + k - 1) % k, j = (i + 1) % k;
    const turn = BigInt(x[i] - x[h]) * BigInt(y[j] - y[h]) - BigInt(y[i] - y[h]) * BigInt(x[j] - x[h]);
    if (turn !== 0n) found.push([x[i], y[i]]);
  }
  const size = found.length;
  let low = 0;
  for (let i = 1; i < size; i++) {
    if (found[i][0] < found[low][0] || (found[i][0] === found[low][0] && found[i][1] < found[low][1])) low = i;
  }
  const p = found[(low + size - 1) % size], q = found[low], r = found[(low + 1) % size];
  const way = BigInt(q[0] - p[0]) * BigInt(r[1] - p[1]) - BigInt(q[1] - p[1]) * BigInt(r[0] - p[0]);
  const step = way > 0n ? 1 : size - 1;
  return found.map((_, i) => found[(low + i * step) % size]);
}

// The two lists of posts. Return true if they describe the same plot.
function sameLand(ax, ay, bx, by) {
  const a = normal(ax, ay), b = normal(bx, by);
  return a.length === b.length && a.every((p, i) => p[0] === b[i][0] && p[1] === b[i][1]);
}

let at = 0;
function list() {
  const k = data[at++];
  const x = [], y = [];
  for (let i = 0; i < k; i++) {
    x.push(data[at++]);
    y.push(data[at++]);
  }
  return [x, y];
}
const [ax, ay] = list();
const [bx, by] = list();
console.log(sameLand(ax, ay, bx, by) ? "YES" : "NO");
