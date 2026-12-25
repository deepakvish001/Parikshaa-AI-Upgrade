const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// All doubled areas stay below 2^53, so plain numbers are exact. d may be rounded only when it is far above any area.
function countCuts(x, y, d) {
  const n = x.length;
  const px = new Float64Array(2 * n);
  const py = new Float64Array(2 * n);
  const pre = new Float64Array(2 * n);
  for (let k = 0; k < 2 * n; k++) {
    px[k] = x[k % n] - x[0];
    py[k] = y[k % n] - y[0];
  }
  for (let k = 0; k + 1 < 2 * n; k++) pre[k + 1] = pre[k] + px[k] * py[k + 1] - py[k] * px[k + 1];
  const total = pre[n];
  const low = total - 2 * d;
  const high = total + 2 * d;
  let start = 0;
  let end = 0;
  let count = 0;
  for (let i = 0; i < n; i++) {
    const last = i + n - 1;
    const twice = (j) => 2 * (pre[j] - pre[i] + px[j] * py[i] - py[j] * px[i]);
    start = Math.max(start, i + 2);
    while (start < last && twice(start) < low) start++;
    end = Math.max(end, start);
    while (end < last && twice(end) <= high) end++;
    count += end - start;
  }
  return count / 2;
}

const n = data[0];
const x = [];
const y = [];
for (let i = 0; i < n; i++) {
  x.push(data[2 + 2 * i]);
  y.push(data[3 + 2 * i]);
}
console.log(String(countCuts(x, y, data[1])));
