const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function topOf(root, x) {
  while (root[x] !== x) {
    root[x] = root[root[x]];
    x = root[x];
  }
  return x;
}

function cableCosts(n, a, b, c, days) {
  const root = new Int32Array(n + 1);
  const nxt = new Int32Array(n + 1);
  const last = new Int32Array(n + 1);
  const gap = new Int32Array(n + 1);
  for (let i = 0; i <= n; i++) root[i] = last[i] = i;
  const order = c.map((_, j) => j).sort((i, j) => c[i] - c[j]);
  let tree = 0;
  for (const j of order) {
    const x = topOf(root, a[j]);
    const y = topOf(root, b[j]);
    if (x === y) continue;
    tree += c[j];
    nxt[last[x]] = y;
    gap[last[x]] = c[j];
    last[x] = last[y];
    root[y] = x;
  }
  const place = new Int32Array(n + 1);
  const line = new Int32Array(n);
  let at = 0;
  for (let x = topOf(root, 1); x > 0; x = nxt[x]) {
    place[x] = at;
    line[at++] = gap[x];
  }
  const table = [line];
  for (let half = 1; 2 * half <= n; half *= 2) {
    const row = table[table.length - 1];
    const up = new Int32Array(row.length - half);
    for (let i = 0; i < up.length; i++) up[i] = Math.max(row[i], row[i + half]);
    table.push(up);
  }
  return days.map((lockers) => {
    const spots = Int32Array.from(lockers, (x) => place[x]).sort();
    let saved = 0;
    for (let i = 1; i < spots.length; i++) {
      const left = spots[i - 1];
      const right = spots[i];
      const level = 31 - Math.clz32(right - left);
      saved += Math.max(table[level][left], table[level][right - (1 << level)]);
    }
    return tree - saved;
  });
}

const [n, m, q] = data;
const a = [];
const b = [];
const c = [];
for (let j = 0; j < m; j++) {
  a.push(data[3 + 3 * j]);
  b.push(data[4 + 3 * j]);
  c.push(data[5 + 3 * j]);
}
const days = [];
let end = 3 + 3 * m;
for (let d = 0; d < q; d++) {
  const k = data[end];
  days.push(data.slice(end + 1, end + 1 + k));
  end += 1 + k;
}
console.log(cableCosts(n, a, b, c, days).join("\n"));
