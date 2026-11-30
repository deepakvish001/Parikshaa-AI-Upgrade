const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]), k = Number(data[1]);
// Days are 1-based: pre[i] = p[1] + ... + p[i], pre[0] = 0. The totals stay under 2 * 10^14,
// inside the exact range of a JavaScript number (2^53).
const pre = new Array(n + 1);
pre[0] = 0;
for (let i = 1; i <= n; i++) pre[i] = pre[i - 1] + Number(data[1 + i]);
// Days s .. s + k - 1 add up to pre[s + k - 1] - pre[s - 1].
let best = pre[k] - pre[0];
let start = 1;
for (let s = 2; s <= n - k + 1; s++) {
  const total = pre[s + k - 1] - pre[s - 1];
  if (total > best) { // strictly larger: on a tie the earlier start stays
    best = total;
    start = s;
  }
}
process.stdout.write(best + " " + start + "\n");
