const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bigger(sorted, x) {
  let lo = 0, hi = sorted.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (sorted[mid] <= x) lo = mid + 1;
    else hi = mid;
  }
  return sorted.length - lo;
}

function rankMoves(before, after) {
  const oldSorted = Int32Array.from(before).sort();
  const newSorted = Int32Array.from(after).sort();
  let up = 0, down = 0;
  for (let i = 0; i < before.length; i++) {
    const oldRank = bigger(oldSorted, before[i]) + 1;
    const newRank = bigger(newSorted, after[i]) + 1;
    if (newRank < oldRank) up++;
    if (newRank > oldRank) down++;
  }
  return [up, down];
}

const n = data[0];
console.log(rankMoves(data.slice(1, n + 1), data.slice(n + 1, 2 * n + 1)).join(" "));
