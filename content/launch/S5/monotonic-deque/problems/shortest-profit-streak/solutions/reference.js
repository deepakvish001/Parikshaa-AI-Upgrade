const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Days l+1..r have total P[r] - P[l]. For each end r we want the largest l < r with
// P[l] <= P[r] - k. int[] deque of prefix indices whose P values rise front to back.
// Sums stay below 2^53, so Numbers are exact. Returns [length, first day] or [-1, -1].
function shortestStreak(a, k) {
  const n = a.length;
  const pre = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) pre[i + 1] = pre[i] + a[i];
  const dq = new Int32Array(n + 1);
  let head = 0;
  let tail = 0;
  dq[tail++] = 0;
  let bestLen = -1;
  let bestStart = -1;
  for (let r = 1; r <= n; r++) {
    while (tail > head && pre[r] - pre[dq[head]] >= k) {
      const l = dq[head++]; // l is done: a later end would only make a longer streak
      if (bestLen === -1 || r - l < bestLen) {
        bestLen = r - l;
        bestStart = l + 1;
      }
    }
    while (tail > head && pre[dq[tail - 1]] >= pre[r]) tail--; // lower and closer start wins
    dq[tail++] = r;
  }
  return [bestLen, bestStart];
}

let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let q = 0; q < t; q++) {
  const n = Number(data[pos++]);
  const k = Number(data[pos++]);
  const a = new Array(n);
  for (let i = 0; i < n; i++) a[i] = Number(data[pos++]);
  const [len, start] = shortestStreak(a, k);
  out.push(len === -1 ? "-1" : `${len} ${start}`);
}
process.stdout.write(out.join("\n") + "\n");
