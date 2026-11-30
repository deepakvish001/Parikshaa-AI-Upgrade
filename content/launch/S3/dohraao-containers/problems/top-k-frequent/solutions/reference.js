// cnt: Map from tag to posts so far. JavaScript has no ordered set, so the board is a binary
// heap of [count, tag] where "better" means a larger count, then the earlier tag in the
// alphabet. A new count pushes a new entry; old entries are stale and skipped when popped.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const q = Number(data[0]);
const k = Number(data[1]);
const cnt = new Map();
const h = [];
const better = (a, b) => a[0] > b[0] || (a[0] === b[0] && a[1] < b[1]);
function push(e) {
  h.push(e);
  let i = h.length - 1;
  while (i > 0) {
    const p = (i - 1) >> 1;
    if (!better(h[i], h[p])) break;
    [h[p], h[i]] = [h[i], h[p]];
    i = p;
  }
}
function pop() {
  const top = h[0];
  const last = h.pop();
  if (h.length > 0) {
    h[0] = last;
    let i = 0;
    for (;;) {
      let s = i;
      const l = 2 * i + 1;
      const r = l + 1;
      if (l < h.length && better(h[l], h[s])) s = l;
      if (r < h.length && better(h[r], h[s])) s = r;
      if (s === i) break;
      [h[s], h[i]] = [h[i], h[s]];
      i = s;
    }
  }
  return top;
}
const out = [];
for (let i = 0; i < q; i++) {
  const w = data[2 + i];
  if (w !== "?") {
    const c = (cnt.get(w) || 0) + 1;
    cnt.set(w, c);
    push([c, w]);
    continue;
  }
  const got = [];
  while (h.length > 0 && got.length < k) {
    const e = pop();
    if (cnt.get(e[1]) === e[0]) got.push(e);
  }
  for (const e of got) push(e);
  out.push(got.length ? got.map((e) => e[1] + " " + e[0]).join(" ") : "EMPTY");
}
process.stdout.write(out.join("\n") + "\n");
