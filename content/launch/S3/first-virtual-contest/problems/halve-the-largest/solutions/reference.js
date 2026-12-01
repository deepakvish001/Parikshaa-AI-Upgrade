// A small binary max-heap on an array: JavaScript has no built-in priority queue.
// Prices are at most 10^9 and the total at most 10^14, below 2^53, so Number is exact.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let p = 0;
const t = Number(data[p++]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = Number(data[p++]);
  const k = Number(data[p++]);
  const h = new Array(n);
  for (let i = 0; i < n; i++) h[i] = Number(data[p++]);
  const sink = (i) => {
    for (;;) {
      const l = 2 * i + 1, r = l + 1;
      let big = i;
      if (l < n && h[l] > h[big]) big = l;
      if (r < n && h[r] > h[big]) big = r;
      if (big === i) return;
      const tmp = h[i]; h[i] = h[big]; h[big] = tmp;
      i = big;
    }
  };
  for (let i = (n >> 1) - 1; i >= 0; i--) sink(i);
  for (let j = 0; j < k; j++) {
    h[0] = Math.floor(h[0] / 2);
    sink(0);
  }
  let total = 0;
  for (let i = 0; i < n; i++) total += h[i];
  out.push(String(total));
}
process.stdout.write(out.join("\n") + "\n");
