const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((w) => w.length > 0).map(Number);

function bestStretch(a, k) {
  const n = a.length;
  // Walk the ring twice; sums stay far below 2^53, so Numbers are exact.
  const m = n + k - 1;
  const pre = new Array(m + 1).fill(0);
  for (let i = 0; i < m; i++) pre[i + 1] = pre[i] + a[i % n];
  // The deque is an array with a head and a tail index: start indices, prefix sums growing.
  const window = new Int32Array(m + 1);
  let head = 0;
  let tail = 0;
  let best = -Infinity;
  for (let j = 1; j <= m; j++) {
    while (tail > head && pre[window[tail - 1]] >= pre[j - 1]) tail--;
    window[tail++] = j - 1;
    while (window[head] < j - k) head++;
    const gain = pre[j] - pre[window[head]];
    if (gain > best) best = gain;
  }
  return best;
}

const n = data[0];
const k = data[1];
process.stdout.write(String(bestStretch(data.slice(2, 2 + n), k)) + "\n");
