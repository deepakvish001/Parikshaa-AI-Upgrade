// JavaScript has no priority queue, so this is a small binary min-heap. Each head is stored as
// value, list, position in 3 parallel arrays; heads compare by value, then by list.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let p = 0;
const m = Number(data[p++]);
const lists = new Array(m);
for (let i = 0; i < m; i++) {
  const L = Number(data[p++]);
  const a = new Array(L);
  for (let j = 0; j < L; j++) a[j] = Number(data[p++]);
  lists[i] = a;
}
const hv = [], hi = [], hj = [];
const less = (x, y) => (hv[x] !== hv[y] ? hv[x] < hv[y] : hi[x] < hi[y]);
const swap = (x, y) => {
  [hv[x], hv[y]] = [hv[y], hv[x]];
  [hi[x], hi[y]] = [hi[y], hi[x]];
  [hj[x], hj[y]] = [hj[y], hj[x]];
};
function push(v, i, j) {
  let c = hv.length;
  hv.push(v); hi.push(i); hj.push(j);
  while (c > 0 && less(c, (c - 1) >> 1)) { swap(c, (c - 1) >> 1); c = (c - 1) >> 1; }
}
function pop() {
  const top = [hv[0], hi[0], hj[0]];
  const last = hv.length - 1;
  swap(0, last);
  hv.pop(); hi.pop(); hj.pop();
  let c = 0;
  for (;;) {
    const l = 2 * c + 1, r = l + 1;
    let s = c;
    if (l < hv.length && less(l, s)) s = l;
    if (r < hv.length && less(r, s)) s = r;
    if (s === c) break;
    swap(c, s);
    c = s;
  }
  return top;
}
for (let i = 0; i < m; i++) if (lists[i].length > 0) push(lists[i][0], i, 0);
const out = [];
while (hv.length > 0) {
  const [v, i, j] = pop();
  out.push(v);
  if (j + 1 < lists[i].length) push(lists[i][j + 1], i, j + 1);
}
process.stdout.write(out.join(" ") + "\n");
