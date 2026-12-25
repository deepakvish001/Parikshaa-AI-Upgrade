const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Stalls are 1..n. Return [score, i, j], or null if no pair is allowed.
function bestPair(n, g, c, rating, kind) {
  let top = -Infinity, other = -Infinity, topKind = 0, topAt = 0, otherAt = 0, best = null;
  for (let j = g + 1; j <= n; j++) {
    const i = j - g;
    const key = rating[i] + c * i;
    if (kind[i] === topKind) {
      if (key > top) { top = key; topAt = i; }
    } else if (key > top) {
      other = top; otherAt = topAt;
      top = key; topKind = kind[i]; topAt = i;
    } else if (key > other) {
      other = key; otherAt = i;
    }
    const left = kind[j] !== topKind ? top : other;
    const at = kind[j] !== topKind ? topAt : otherAt;
    if (at) {
      const score = left + rating[j] - c * j;
      if (best === null || score > best[0]) best = [score, at, j];
    }
  }
  return best;
}

const [n, g, c] = data;
const rating = [0, ...data.slice(3, 3 + n)];
const kind = [0, ...data.slice(3 + n, 3 + 2 * n)];
const best = bestPair(n, g, c, rating, kind);
console.log(best === null ? "NONE" : best.join(" "));
