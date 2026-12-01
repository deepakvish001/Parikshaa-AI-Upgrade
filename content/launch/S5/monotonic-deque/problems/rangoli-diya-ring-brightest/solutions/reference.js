const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0).map(Number);

// best[s] = the brightest diya in the arc s, s + 1, ..., s + k - 1, going round the circle.
// Walk the circle "twice": virtual index i stands for diya i % n. The deque is an Int32Array with head
// and tail, holding virtual indices whose brightness falls from front to back.
function arcMax(b, k) {
  const n = b.length;
  const best = new Array(n);
  const dq = new Int32Array(n + k);
  let head = 0;
  let tail = 0;
  for (let i = 0; i < n + k - 1; i++) {
    while (tail > head && b[dq[tail - 1] % n] <= b[i % n]) tail--;
    dq[tail++] = i;
    if (dq[head] <= i - k) head++; // that diya is no longer in the arc
    if (i >= k - 1) best[i - k + 1] = b[dq[head] % n];
  }
  return best;
}

const n = data[0];
const k = data[1];
const b = data.slice(2, 2 + n);
process.stdout.write(arcMax(b, k).join(" ") + "\n");
