// JavaScript has no heap, so this is a small binary MIN-heap in an array: h[0] is the
// smallest, and it holds the k largest scores so far. Scores up to 10^6 are exact numbers.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const k = Number(data[1]);
const h = [];
function up(i) {
  while (i > 0) {
    const p = (i - 1) >> 1;
    if (h[p] <= h[i]) break;
    [h[p], h[i]] = [h[i], h[p]];
    i = p;
  }
}
function down(i) {
  for (;;) {
    let s = i;
    const l = 2 * i + 1;
    const r = l + 1;
    if (l < h.length && h[l] < h[s]) s = l;
    if (r < h.length && h[r] < h[s]) s = r;
    if (s === i) return;
    [h[s], h[i]] = [h[i], h[s]];
    i = s;
  }
}
const out = new Array(n);
for (let i = 0; i < n; i++) {
  const x = Number(data[2 + i]);
  if (h.length < k) {
    h.push(x);
    up(h.length - 1);
  } else if (x > h[0]) {
    h[0] = x;
    down(0);
  }
  out[i] = h.length < k ? -1 : h[0];
}
process.stdout.write(out.join("\n") + "\n");
