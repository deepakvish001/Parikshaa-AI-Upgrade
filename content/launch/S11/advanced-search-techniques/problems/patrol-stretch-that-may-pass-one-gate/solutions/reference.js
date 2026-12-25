const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [p, q]: the best total a / total b in lowest terms.
function bestStretch(L, a, b) {
  const n = a.length;
  let p = 0;
  let q = 1;
  const c = new Float64Array(n);
  const sa = new Float64Array(n + 1);
  const sb = new Float64Array(n + 1);
  const pre = new Float64Array(n + 1);
  const window = new Int32Array(n);
  while (true) {
    for (let i = 0; i < n; i++) {
      c[i] = a[i] * q - b[i] * p;
      sa[i + 1] = sa[i] + a[i];
      sb[i + 1] = sb[i] + b[i];
      pre[i + 1] = pre[i] + c[i];
    }
    let best = [-Infinity, 0, 1];
    let skipped = null;
    let low = 0;
    let head = 0;
    let tail = 0;
    for (let r = 0; r < n; r++) {
      while (tail > head && c[window[tail - 1]] >= c[r]) tail--;
      window[tail++] = r;
      if (window[head] <= r - L) head++;
      if (r < L - 1) continue;
      if (skipped !== null) skipped = [skipped[0] + c[r], skipped[1] + a[r], skipped[2] + b[r]];
      const start = r - L + 1;
      const k = window[head];
      const exact = [pre[r + 1] - pre[start] - c[k], sa[r + 1] - sa[start] - a[k], sb[r + 1] - sb[start] - b[k]];
      if (skipped === null || exact[0] > skipped[0]) skipped = exact;
      if (pre[start] < pre[low]) low = start;
      const whole = [pre[r + 1] - pre[low], sa[r + 1] - sa[low], sb[r + 1] - sb[low]];
      const last = [pre[r] - pre[low], sa[r] - sa[low], sb[r] - sb[low]];
      if (r - low >= L - 1 && last[0] > skipped[0]) skipped = last;
      const top = whole[0] >= skipped[0] ? whole : skipped;
      if (top[0] > best[0]) best = top;
    }
    if (best[0] <= 0) return [p, q];
    let x = best[1];
    let y = best[2];
    while (y !== 0) [x, y] = [y, x % y];
    p = best[1] / x;
    q = best[2] / x;
  }
}

const [n, L] = data;
console.log(bestStretch(L, data.slice(2, 2 + n), data.slice(2 + n)).join(" "));
