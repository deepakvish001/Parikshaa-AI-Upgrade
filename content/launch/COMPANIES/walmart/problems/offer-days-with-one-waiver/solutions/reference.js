const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestOffers(n, k, gain, rest) {
  let used = new Array(n + 1).fill(0);
  let freeRow = new Array(n + 1).fill(0);
  for (let round = 0; round < k; round++) {
    const newUsed = new Array(n + 1).fill(0);
    const newFree = new Array(n + 1).fill(0);
    for (let i = n - 1; i >= 0; i--) {
      const later = Math.min(n, i + rest[i] + 1);
      const a = gain[i] + used[later];
      const b = gain[i] + Math.max(freeRow[later], used[i + 1]);
      newUsed[i] = Math.max(a, newUsed[i + 1]);
      newFree[i] = Math.max(b, newFree[i + 1]);
    }
    used = newUsed;
    freeRow = newFree;
  }
  return freeRow[0];
}

const n = data[0];
const k = data[1];
console.log(String(bestOffers(n, k, data.slice(2, 2 + n), data.slice(2 + n, 2 + 2 * n))));
