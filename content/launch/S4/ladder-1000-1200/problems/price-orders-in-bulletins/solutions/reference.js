const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);
let pos = 0;
const n = Number(data[pos++]), m = Number(data[pos++]), k = Number(data[pos++]);
const a = new Array(n + 1).fill(0);
for (let i = 1; i <= n; i++) a[i] = Number(data[pos++]);
const ol = new Array(m + 1), orr = new Array(m + 1), od = new Array(m + 1);
for (let j = 1; j <= m; j++) {
  ol[j] = Number(data[pos++]);
  orr[j] = Number(data[pos++]);
  od[j] = Number(data[pos++]);
}
// Step 1: how many times is each order used? +1 at x, -1 at y + 1, then a running sum.
const use = new Array(m + 2).fill(0);
for (let b = 0; b < k; b++) {
  const x = Number(data[pos++]), y = Number(data[pos++]);
  use[x] += 1;
  use[y + 1] -= 1;
}
// Step 2: order j adds d[j] * times to stalls l..r. The totals stay below about 10^15, inside the
// exact range of a JavaScript number (2^53, about 9 * 10^15).
const add = new Array(n + 2).fill(0);
let times = 0;
for (let j = 1; j <= m; j++) {
  times += use[j];
  add[ol[j]] += od[j] * times;
  add[orr[j] + 1] -= od[j] * times;
}
// Step 3: a running sum of add gives the total increase of each stall.
const out = new Array(n);
let run = 0;
for (let i = 1; i <= n; i++) {
  run += add[i];
  out[i - 1] = a[i] + run;
}
process.stdout.write(out.join(" ") + "\n");
