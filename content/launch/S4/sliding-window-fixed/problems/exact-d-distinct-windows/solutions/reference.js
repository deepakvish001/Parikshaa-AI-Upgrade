const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], k = data[1], d = data[2];
// song id -> how many times it plays inside the window; a key is deleted when it hits 0
const cnt = new Map();
let good = 0;
for (let i = 0; i < n; i++) {
  const x = data[3 + i];
  cnt.set(x, (cnt.get(x) || 0) + 1);
  if (i >= k) {
    const y = data[3 + i - k];
    const c = cnt.get(y) - 1;
    if (c === 0) cnt.delete(y);
    else cnt.set(y, c);
  }
  if (i >= k - 1 && cnt.size === d) good++;
}
process.stdout.write(String(good) + "\n");
