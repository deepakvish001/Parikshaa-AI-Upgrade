// JavaScript has no priority queue: a binary min-heap in an array. Values are at most
// 2 * 10^9 in size, far below 2^53, so Number holds them exactly; we only compare them.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const q = Number(data[0]);
const h = [];
function push(x) {
  let i = h.length;
  h.push(x);
  while (i > 0) {
    const p = (i - 1) >> 1;
    if (h[p] <= h[i]) break;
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
      const l = 2 * i + 1, r = l + 1;
      let m = i;
      if (l < h.length && h[l] < h[m]) m = l;
      if (r < h.length && h[r] < h[m]) m = r;
      if (m === i) break;
      [h[m], h[i]] = [h[i], h[m]];
      i = m;
    }
  }
  return top;
}
const out = [];
let p = 1;
for (let i = 0; i < q; i++) {
  const cmd = data[p++];
  if (cmd === "push") push(Number(data[p++]));
  else out.push(h.length > 0 ? String(pop()) : "EMPTY");
}
process.stdout.write(out.join("\n") + "\n");
