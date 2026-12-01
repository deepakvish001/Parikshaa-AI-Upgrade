const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0).map(Number);

// pre[i] = p[0] + ... + p[i - 1]. The stretch of days j + 1 .. e (1-based) earns pre[e] - pre[j],
// and its length e - j must be between L and R, so j runs over e - R .. e - L.
// For each end e, take the smallest pre[j] in that window. The deque is an Int32Array with head and
// tail, holding j with rising pre[j]. Sums stay within 10^10, so plain numbers are exact.
function bestStretch(p, L, R) {
  const n = p.length;
  const pre = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) pre[i + 1] = pre[i] + p[i];
  const dq = new Int32Array(n + 1);
  let head = 0;
  let tail = 0;
  let best = -Infinity;
  for (let e = L; e <= n; e++) {
    const j = e - L;
    while (tail > head && pre[dq[tail - 1]] >= pre[j]) tail--;
    dq[tail++] = j;
    if (dq[head] < e - R) head++;
    const cand = pre[e] - pre[dq[head]];
    if (cand > best) best = cand;
  }
  return best;
}

const n = data[0];
const L = data[1];
const R = data[2];
console.log(String(bestStretch(data.slice(3, 3 + n), L, R)));
