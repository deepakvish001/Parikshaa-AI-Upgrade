const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const a = data.slice(1, 1 + n);
// Every total is below 2^53 in size (at most 2 * 10^14), so a plain Number holds it exactly.
// right[i] = the best block inside days i..n-1
const right = new Array(n);
let run = 0;
for (let i = n - 1; i >= 0; i--) {
  run = a[i] + Math.max(run, 0);
  right[i] = i === n - 1 ? run : Math.max(right[i + 1], run);
}
let cur = 0, leftBest = -Infinity, ans = -Infinity;
for (let i = 0; i + 1 < n; i++) {
  cur = a[i] + Math.max(cur, 0);
  leftBest = Math.max(leftBest, cur);
  ans = Math.max(ans, leftBest + right[i + 1]);
}
process.stdout.write(String(ans) + "\n");
