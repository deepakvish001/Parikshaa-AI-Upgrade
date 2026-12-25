const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [p, q] in lowest terms.
function bestRatio(w, s, c) {
  const n = s.length;
  let p = 0;
  let q = 1;
  const best = new Float64Array(n + 1);
  const seen = new Float64Array(n + 1);
  const paid = new Float64Array(n + 1);
  const window = new Int32Array(n + 1);
  for (;;) {
    let head = 0;
    let tail = 1;
    window[0] = 0;
    for (let i = 1; i <= n; i++) {
      if (window[head] < i - w) head++;
      const j = window[head];
      best[i] = best[j] + s[i - 1] * q - p * c[i - 1];
      seen[i] = seen[j] + s[i - 1];
      paid[i] = paid[j] + c[i - 1];
      while (tail > head && best[window[tail - 1]] <= best[i]) tail--;
      window[tail++] = i;
    }
    let end = n - w + 1;
    for (let i = end; i <= n; i++) if (best[i] > best[end]) end = i;
    if (best[end] <= 0) return [p, q];
    let a = seen[end];
    let b = paid[end];
    while (b) [a, b] = [b, a % b];
    p = seen[end] / a;
    q = paid[end] / a;
  }
}

const n = data[0];
const w = data[1];
console.log(bestRatio(w, data.slice(2, 2 + n), data.slice(2 + n, 2 + 2 * n)).join(" "));
