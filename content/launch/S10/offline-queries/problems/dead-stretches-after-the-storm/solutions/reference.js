const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// section i has strength a[i - 1]; question j looks at sections ls[j]..rs[j] with force ws[j].
function deadStretches(a, ls, rs, ws) {
  const n = a.length;
  const tree = new Int32Array(n + 1);
  const add = (i, v) => {
    for (; i <= n; i += i & -i) tree[i] += v;
  };
  const total = (i) => {
    let s = 0;
    for (; i > 0; i -= i & -i) s += tree[i];
    return s;
  };
  const on = [];
  for (let i = 1; i < n; i++) if (a[i - 1] > a[i]) on.push(i);
  const off = on.slice();
  on.sort((x, y) => a[x] - a[y]);
  off.sort((x, y) => a[x - 1] - a[y - 1]);
  const order = [...ls.keys()].sort((x, y) => ws[x] - ws[y]);
  const answer = new Array(ls.length).fill(0);
  let x = 0;
  let y = 0;
  for (const j of order) {
    const w = ws[j];
    while (x < on.length && a[on[x]] < w) add(on[x++] + 1, 1);
    while (y < off.length && a[off[y] - 1] < w) add(off[y++] + 1, -1);
    answer[j] = (a[ls[j] - 1] < w ? 1 : 0) + total(rs[j]) - total(ls[j]);
  }
  return answer;
}

const [n, q] = data;
const rest = data.slice(2 + n);
const ls = [];
const rs = [];
const ws = [];
for (let i = 0; i < q; i++) {
  ls.push(rest[3 * i]);
  rs.push(rest[3 * i + 1]);
  ws.push(rest[3 * i + 2]);
}
console.log(deadStretches(data.slice(2, 2 + n), ls, rs, ws).join("\n"));
