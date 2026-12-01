const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0).map(Number);

// peaks[j] = the peak hour (0-based index) of hours j .. j + k - 1: the highest usage, the earliest on ties.
// The deque is an Int32Array with head and tail; usage never rises from front to back, older equal in front.
function windowPeaks(u, k) {
  const n = u.length;
  const peaks = [];
  const dq = new Int32Array(n);
  let head = 0;
  let tail = 0;
  for (let i = 0; i < n; i++) {
    while (tail > head && u[dq[tail - 1]] < u[i]) tail--; // strictly lower: never a peak again
    dq[tail++] = i;
    if (dq[head] <= i - k) head++; // the front hour has left the window
    if (i >= k - 1) peaks.push(dq[head]);
  }
  return peaks;
}

const n = data[0];
const k = data[1];
const u = data.slice(2, 2 + n);
const hours = [];
for (const p of windowPeaks(u, k)) {
  // The peak index never goes back, so equal hours come one after another.
  if (hours.length === 0 || hours[hours.length - 1] !== p + 1) hours.push(p + 1);
}
process.stdout.write(hours.length + "\n" + hours.join(" ") + "\n");
