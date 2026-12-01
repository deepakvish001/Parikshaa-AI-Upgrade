const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
// B is a Float64Array: its sort() is numeric, while a plain array's default sort compares text.
// Budgets reach 4 * 10^9, past what an int32 holds, and counts reach 10^10; both are far below
// 2^53, so Number is exact.
const n = data[0], m = data[1], q = data[2];
const A = data.slice(3, 3 + n);
const B = Float64Array.from(data.slice(3 + n, 3 + n + m)).sort();
const budgets = data.slice(3 + n + m, 3 + n + m + q);
A.sort((x, y) => x - y); // not needed for the answer: it makes the searches faster

function upperBound(key) {
  let lo = 0, hi = m;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (B[mid] <= key) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

const out = [];
for (const t of budgets) {
  let total = 0;
  for (let i = 0; i < n; i++) total += upperBound(t - A[i]);
  out.push(String(total));
}
process.stdout.write(out.join("\n") + "\n");
