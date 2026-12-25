const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function firstAtLeast(a, lo, hi, v) {
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (a[mid] < v) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

function largestSquare(w, h, xs, ys) {
  const posts = xs.map((x, i) => [x, ys[i]]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const n = posts.length;
  const inside = new Float64Array(n + 2);
  const fits = (s) => {
    let size = 2;
    let left = 0;
    let right = 0;
    inside[0] = 0;
    inside[1] = h;
    let big = h >= s ? 1 : 0;
    for (let k = -1; k < n; k++) {
      const a = k < 0 ? 0 : posts[k][0];
      if (k >= 0 && a > w - s) break;
      while (right < n && posts[right][0] < a + s) {
        const y = posts[right][1];
        const at = firstAtLeast(inside, 0, size, y);
        const above = inside[at];
        const below = at === 0 ? 0 : inside[at - 1];
        big += (y - below >= s) + (above - y >= s) - (above - below >= s);
        inside.copyWithin(at + 1, at, size);
        inside[at] = y;
        size++;
        right++;
      }
      while (left < right && posts[left][0] <= a) {
        const y = posts[left][1];
        const at = firstAtLeast(inside, 1, size, y);
        const below = inside[at - 1];
        const above = inside[at + 1];
        big += (above - below >= s) - (y - below >= s) - (above - y >= s);
        inside.copyWithin(at, at + 1, size);
        size--;
        left++;
      }
      if (big > 0) return true;
    }
    return false;
  };
  let low = 1;
  let high = Math.min(w, h);
  while (low < high) {
    const mid = Math.floor((low + high + 1) / 2);
    if (fits(mid)) low = mid;
    else high = mid - 1;
  }
  return low;
}

const [w, h, n] = data;
const xs = [];
const ys = [];
for (let i = 0; i < n; i++) {
  xs.push(data[3 + 2 * i]);
  ys.push(data[4 + 2 * i]);
}
console.log(String(largestSquare(w, h, xs, ys)));
