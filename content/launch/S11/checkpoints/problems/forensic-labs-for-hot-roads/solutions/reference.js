const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Road j joins a[j] and b[j] with heat w[j]. Return the n totals for k = 1..n.
function labDamage(n, a, b, w) {
  const boss = new Int32Array(n + 1);
  const size = new Int32Array(n + 1).fill(1);
  const heat = new Int32Array(n + 1);
  for (let i = 0; i <= n; i++) boss[i] = i;
  const find = (x) => {
    while (boss[x] !== x) {
      boss[x] = boss[boss[x]];
      x = boss[x];
    }
    return x;
  };
  const order = w.map((_, j) => j).sort((i, j) => w[i] - w[j]);
  const best = new Array(n + 1).fill(0);
  const paths = [];
  let everything = 0;
  for (const j of order) {
    let x = find(a[j]);
    let y = find(b[j]);
    if (x === y) continue;
    const stepX = size[x] * (w[j] - heat[x]);
    const stepY = size[y] * (w[j] - heat[y]);
    everything += stepX + stepY;
    const keep = Math.max(best[x] + stepX, best[y] + stepY);
    paths.push(Math.min(best[x] + stepX, best[y] + stepY));
    if (size[x] < size[y]) [x, y] = [y, x];
    boss[y] = x;
    size[x] += size[y];
    heat[x] = w[j];
    best[x] = keep;
  }
  paths.push(best[find(1)]);
  paths.sort((p, q) => q - p);
  return paths.map((value) => (everything -= value));
}

const n = data[0];
const a = [];
const b = [];
const w = [];
for (let at = 2; at < data.length; at += 3) {
  a.push(data[at]);
  b.push(data[at + 1]);
  w.push(data[at + 2]);
}
console.log(labDamage(n, a, b, w).join(" "));
