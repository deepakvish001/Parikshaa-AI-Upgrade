const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function seenLengths(x1, y1, x2, y2) {
  const n = x1.length;
  const events = [];
  for (let i = 0; i < n; i++) events.push([x1[i], 1, i], [x2[i], 0, i]);
  events.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const seen = new Array(n).fill(0);
  const order = new Int32Array(n);
  let size = 0;
  let last = 0;
  for (const [x, starts, i] of events) {
    if (size > 0) seen[order[size - 1]] += x - last;
    last = x;
    const px = starts ? x1[i] : x2[i];
    const py = starts ? y1[i] : y2[i];
    let lo = 0;
    let hi = size;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      const j = order[mid];
      if ((x2[j] - x1[j]) * (py - y1[j]) - (y2[j] - y1[j]) * (px - x1[j]) > 0) lo = mid + 1;
      else hi = mid;
    }
    if (starts) {
      order.copyWithin(lo + 1, lo, size);
      order[lo] = i;
      size++;
    } else {
      order.copyWithin(lo, lo + 1, size);
      size--;
    }
  }
  return seen;
}

const n = data[0];
const cols = [[], [], [], []];
for (let i = 0; i < 4 * n; i++) cols[i % 4].push(data[1 + i]);
console.log(seenLengths(...cols).join(" "));
