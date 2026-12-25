const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function canCross(flat, c, w, day) {
  const size = flat.length;
  const best = new Int32Array(size).fill(size + 1);
  const done = new Uint8Array(size);
  const queue = new Int32Array(10 * size + 10);
  let head = 5 * size + 5, tail = head;
  for (let x = 0; x < size; x += c) {
    best[x] = flat[x] <= day ? 1 : 0;
    if (best[x]) queue[tail++] = x;
    else queue[--head] = x;
  }
  while (head < tail) {
    const x = queue[head++];
    if (done[x]) continue;
    done[x] = 1;
    if (best[x] > w) return false;
    if (x % c === c - 1) return true;
    for (const y of [x - c, x + c, x % c ? x - 1 : -1, (x + 1) % c ? x + 1 : -1]) {
      if (y < 0 || y >= size) continue;
      const wet = flat[y] <= day ? 1 : 0;
      const value = best[x] + wet;
      if (value < best[y]) {
        best[y] = value;
        if (wet) queue[tail++] = y;
        else queue[--head] = y;
      }
    }
  }
  return false;
}

// t is an array of rows
function lastDay(t, w) {
  const c = t[0].length;
  const flat = t.flat();
  const days = [...new Set(flat)].sort((a, b) => a - b);
  let lo = 0, hi = days.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (canCross(flat, c, w, days[mid])) lo = mid + 1;
    else hi = mid;
  }
  return lo < days.length ? days[lo] - 1 : -1;
}

const [r, c, w] = data;
const t = [];
for (let i = 0; i < r; i++) t.push(data.slice(3 + i * c, 3 + (i + 1) * c));
console.log(lastDay(t, w));
