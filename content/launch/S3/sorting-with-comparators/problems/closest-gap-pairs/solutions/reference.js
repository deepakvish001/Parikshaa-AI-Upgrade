const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
// A compare function is a must: the default sort compares text. Gaps are at most 4 * 10^9,
// exact in a JavaScript number.
a.sort((x, y) => x - y);
let best = a[1] - a[0];
let pairs = [];
for (let i = 0; i + 1 < n; i++) {
  const gap = a[i + 1] - a[i];
  if (gap < best) {
    best = gap;
    pairs = [i];
  } else if (gap === best) {
    pairs.push(i);
  }
}
const out = [best + " " + pairs.length];
for (const i of pairs) out.push(a[i] + " " + a[i + 1]);
process.stdout.write(out.join("\n") + "\n");
