const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], k = data[1];
// Every prefix total is at most 2 * 10^14 in size and K is at most 10^15, both below 2^53,
// so plain Numbers hold them exactly.
// p[j] = a[0] + ... + a[j - 1]; the block of days i + 1 .. j totals p[j] - p[i]
const p = new Float64Array(n + 1);
for (let i = 0; i < n; i++) p[i + 1] = p[i] + data[2 + i];
const dq = new Int32Array(n + 1);   // starts, p[i] strictly increasing; the deque is dq[head .. tail - 1]
let head = 0, tail = 0, best = n + 1;
for (let j = 0; j <= n; j++) {
  while (head < tail && p[j] - p[dq[head]] >= k) {
    best = Math.min(best, j - dq[head]);
    head++;
  }
  while (head < tail && p[dq[tail - 1]] >= p[j]) tail--;
  dq[tail++] = j;
}
console.log(best <= n ? best : -1);
