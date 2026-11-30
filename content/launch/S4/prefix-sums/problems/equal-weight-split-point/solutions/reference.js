const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
// pre[i] = total of plots 1..i. Totals stay below 7 * 10^13 < 2^53, so a Number holds them exactly.
const pre = new Array(n + 1).fill(0);
for (let i = 1; i <= n; i++) pre[i] = pre[i - 1] + data[i];
let answer = -1;
for (let i = 1; i <= n; i++) {
  const left = pre[i - 1];
  const right = pre[n] - pre[i];
  if (left === right) {
    answer = i;
    break;
  }
}
console.log(String(answer));
