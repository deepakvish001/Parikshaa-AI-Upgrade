const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((v) => v.length > 0);

// Scores stay below about 3 * 10^9 in size, far below 2^53, so Numbers are exact.
// Returns null when no pair is allowed.
function bestPair(x, h, k) {
  const n = x.length;
  const dq = new Array(n);
  let head = 0, tail = 0;
  let best = null;
  for (let j = 0; j < n; j++) {
    while (head < tail && x[dq[head]] < x[j] - k) head++; // out of the window
    if (head < tail) {
      const i = dq[head];
      const score = h[i] - x[i] + h[j] + x[j];
      if (best === null || score > best) best = score;
    }
    while (head < tail && h[dq[tail - 1]] - x[dq[tail - 1]] <= h[j] - x[j]) tail--;
    dq[tail++] = j;
  }
  return best;
}

const n = Number(data[0]), k = Number(data[1]);
const x = [], h = [];
for (let i = 0; i < n; i++) x.push(Number(data[2 + i]));
for (let i = 0; i < n; i++) h.push(Number(data[2 + n + i]));
const best = bestPair(x, h, k);
process.stdout.write((best === null ? "NO PAIR" : String(best)) + "\n");
