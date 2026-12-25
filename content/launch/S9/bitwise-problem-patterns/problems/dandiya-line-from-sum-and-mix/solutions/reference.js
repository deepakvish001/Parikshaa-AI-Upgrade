const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// s[i] and x[i] are the sum and XOR of badges i and i+1 (0-indexed). Return the count.
function countLines(n, s, x) {
  const mask = (1 << 30) - 1;
  let prefix = 0, fixed = 0, value = 0;
  for (let i = 0; i + 1 < n; i++) {
    if (s[i] < x[i] || (s[i] - x[i]) % 2 !== 0) return 0;
    const both = (s[i] - x[i]) / 2;
    if (both & x[i]) return 0;
    const known = mask & ~x[i];
    const want = (both ^ prefix) & known;
    if ((want ^ value) & fixed & known) return 0;
    fixed |= known;
    value |= want;
    prefix ^= x[i];
  }
  let free = 30;
  for (let b = 0; b < 30; b++) free -= (fixed >> b) & 1;
  return 2 ** free;
}

const n = data[0];
console.log(countLines(n, data.slice(1, n), data.slice(n)));
