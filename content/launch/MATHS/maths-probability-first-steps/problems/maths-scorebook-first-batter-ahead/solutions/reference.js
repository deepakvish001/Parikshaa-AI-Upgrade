const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function below(b, v) {
  let lo = 0, hi = b.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (b[mid] < v) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

// Return [p, q] in lowest terms, or null if no pair has total at least T.
function aheadChance(T, a, b) {
  b.sort((x, y) => x - y);
  let seen = 0, ahead = 0;
  for (const x of a) {
    const low = below(b, T - x);
    seen += b.length - low;
    ahead += Math.max(0, below(b, x) - low);
  }
  if (seen === 0) return null;
  let g = ahead, h = seen;
  while (h !== 0) [g, h] = [h, g % h];
  return [ahead / g, seen / g];
}

const n = data[0];
const answer = aheadChance(data[2], data.slice(3, 3 + n), data.slice(3 + n));
console.log(answer === null ? "-1" : answer.join(" "));
