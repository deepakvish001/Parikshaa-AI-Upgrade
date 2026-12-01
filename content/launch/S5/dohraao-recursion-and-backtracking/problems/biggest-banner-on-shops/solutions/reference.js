const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Areas reach 10^18, past 2^53, so they are BigInt. Heights and widths stay Numbers.
let h = [];
let w = [];

// Best banner that covers both shop mid and shop mid + 1, inside lo..hi.
function crossBest(lo, mid, hi) {
  let i = mid;
  let j = mid + 1;
  let low = Math.min(h[i], h[j]);
  let width = w[i] + w[j];
  // low * width fits in a Number only up to 2^53, so keep the best as BigInt.
  let best = BigInt(low) * BigInt(width);
  while (i > lo || j < hi) {
    // Grow towards the taller next shop: the height drops as little as possible.
    if (j < hi && (i === lo || h[j + 1] >= h[i - 1])) {
      j++;
      low = Math.min(low, h[j]);
      width += w[j];
    } else {
      i--;
      low = Math.min(low, h[i]);
      width += w[i];
    }
    // A rough check in Number first, the exact one in BigInt.
    if (low * width >= Number(best) * (1 - 1e-12)) {
      const area = BigInt(low) * BigInt(width);
      if (area > best) best = area;
    }
  }
  return best;
}

function bestArea(lo, hi) {
  if (lo === hi) return BigInt(h[lo]) * BigInt(w[lo]);
  const mid = (lo + hi) >> 1;
  const leftBest = bestArea(lo, mid);
  const rightBest = bestArea(mid + 1, hi);
  const cross = crossBest(lo, mid, hi);
  let res = leftBest > rightBest ? leftBest : rightBest;
  if (cross > res) res = cross;
  return res;
}

const n = Number(data[0]);
for (let i = 0; i < n; i++) w.push(Number(data[1 + i]));
for (let i = 0; i < n; i++) h.push(Number(data[1 + n + i]));
process.stdout.write(bestArea(0, n - 1).toString() + "\n");
