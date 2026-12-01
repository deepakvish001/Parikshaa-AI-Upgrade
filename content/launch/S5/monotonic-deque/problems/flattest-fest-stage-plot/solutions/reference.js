const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Max (wantMax) or min of every window of w values in seq[start], seq[start + step], ...
// int[] deque of positions; values fall (max) or rise (min) from front to back.
function windowBest(seq, len, step, start, w, wantMax, dq, out) {
  let head = 0;
  let tail = 0;
  for (let i = 0; i < len; i++) {
    const x = seq[start + i * step];
    while (tail > head) {
      const y = seq[start + dq[tail - 1] * step];
      if (wantMax ? y <= x : y >= x) tail--;
      else break;
    }
    dq[tail++] = i;
    if (dq[head] <= i - w) head++;
    if (i >= w - 1) out[i - w + 1] = seq[start + dq[head] * step];
  }
}

// Pass 1: window of b along every row. Pass 2: window of a down every column of pass 1.
// Returns [spread, row, column] of the flattest plot, the first one in reading order on ties.
function flattestPlot(h, n, m, a, b) {
  const cols = m - b + 1;
  const rows = n - a + 1;
  const big = Math.max(n, m);
  const rmax = new Int32Array(n * cols);
  const rmin = new Int32Array(n * cols);
  const pmax = new Int32Array(rows * cols);
  const pmin = new Int32Array(rows * cols);
  const dq = new Int32Array(big);
  const tmp = new Int32Array(big);
  for (let r = 0; r < n; r++) {
    windowBest(h, m, 1, r * m, b, true, dq, rmax.subarray(r * cols, (r + 1) * cols));
    windowBest(h, m, 1, r * m, b, false, dq, rmin.subarray(r * cols, (r + 1) * cols));
  }
  for (let c = 0; c < cols; c++) {
    windowBest(rmax, n, cols, c, a, true, dq, tmp);
    for (let r = 0; r < rows; r++) pmax[r * cols + c] = tmp[r];
    windowBest(rmin, n, cols, c, a, false, dq, tmp);
    for (let r = 0; r < rows; r++) pmin[r * cols + c] = tmp[r];
  }
  let best = -1;
  let br = 0;
  let bc = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const spread = pmax[r * cols + c] - pmin[r * cols + c];
      if (best === -1 || spread < best) {
        best = spread;
        br = r + 1;
        bc = c + 1;
      }
    }
  }
  return [best, br, bc];
}

const n = Number(data[0]);
const m = Number(data[1]);
const a = Number(data[2]);
const b = Number(data[3]);
const h = new Int32Array(n * m);
for (let r = 0; r < n; r++) {
  const s = data[4 + r];
  for (let c = 0; c < m; c++) h[r * m + c] = s.charCodeAt(c) - 48;
}
process.stdout.write(flattestPlot(h, n, m, a, b).join(" ") + "\n");
