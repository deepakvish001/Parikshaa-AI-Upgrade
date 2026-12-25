const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function winningCuts(n, k, a) {
  const shortReels = a.filter((x) => x <= k).length;
  if (shortReels > 0) return shortReels;
  const size = k + 1;
  let total = 0;
  for (const x of a) total ^= x % size;
  let good = 0;
  if (total !== 0) {
    for (const x of a) {
      const value = x % size;
      const target = value ^ total;
      if (target < value || (target <= k && x - size > k)) good++;
    }
  }
  return good;
}

console.log(winningCuts(data[0], data[1], data.slice(2)));
