const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
// Every sum here is at most 2 * 10^14 and x at most 10^15, below 2^53, so plain Numbers are exact.
const x = Number(data[1]);
const w = new Array(n);
let total = 0;
for (let i = 0; i < n; i++) {
  w[i] = Number(data[2 + i]);
  total += w[i];
}
// The middle block left behind holds total - x tonnes; keep it as long as possible.
const target = total - x;
if (target < 0) {
  process.stdout.write("-1\n");
} else {
  let keep = -1, cur = 0, left = 0;
  for (let right = 0; right < n; right++) {
    cur += w[right];
    while (cur > target) {
      cur -= w[left];
      left++;
    }
    if (cur === target && right - left + 1 > keep) keep = right - left + 1;
  }
  process.stdout.write((keep >= 0 ? n - keep : -1) + "\n");
}
