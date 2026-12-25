const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// asks[j] is [l, r, target]. Return the smallest ceiling for each, or -1. All sums stay below 2^53.
function fineCeilings(fines, asks) {
  const n = fines.length;
  let size = 1;
  while (size < n) size *= 2;
  const order = fines.map((_, i) => i).sort((a, b) => fines[a] - fines[b] || a - b);
  const rolls = new Array(2 * size), paid = new Array(2 * size);
  const high = new Array(2 * size).fill(fines[order[n - 1]]);
  for (let k = 0; k < size; k++) {
    rolls[size + k] = k < n ? [order[k] + 1] : [];
    if (k < n) high[size + k] = fines[order[k]];
  }
  for (let v = size - 1; v > 0; v--) {
    const a = rolls[2 * v], b = rolls[2 * v + 1], c = [];
    for (let i = 0, j = 0; i < a.length || j < b.length; ) c.push(j >= b.length || (i < a.length && a[i] < b[j]) ? a[i++] : b[j++]);
    rolls[v] = c;
    high[v] = high[2 * v + 1];
  }
  for (let v = 1; v < 2 * size; v++) {
    paid[v] = [0];
    for (const i of rolls[v]) paid[v].push(paid[v][paid[v].length - 1] + fines[i - 1]);
  }
  const below = (a, value) => {
    let lo = 0, hi = a.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (a[mid] < value) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  return asks.map(([l, r, target]) => {
    const many = r - l + 1;
    if (paid[1][r] - paid[1][l - 1] < target) return -1;
    let v = 1, full = 0, low = 0;
    while (v < size) {
      v *= 2;
      const a = below(rolls[v], l), b = below(rolls[v], r + 1);
      const money = paid[v][b] - paid[v][a];
      if (low + money + high[v] * (many - full - (b - a)) < target) {
        full += b - a;
        low += money;
        v++;
      }
    }
    return Math.ceil((target - low) / (many - full));
  });
}

const n = data[0], q = data[1];
const fines = data.slice(2, 2 + n);
const asks = [];
for (let t = 0; t < q; t++) asks.push(data.slice(2 + n + 3 * t, 5 + n + 3 * t));
console.log(fineCeilings(fines, asks).join("\n"));
