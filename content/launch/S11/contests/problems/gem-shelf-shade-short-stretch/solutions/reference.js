const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [length, start] of the shortest stretch that can make t, or null.
function shortestStretch(n, t, a) {
  const code = new Array(30).fill(0);
  const pos = new Array(30).fill(0);
  let best = null;
  for (let right = 1; right <= n; right++) {
    let x = a[right - 1];
    let where = right;
    for (let bit = 29; bit >= 0; bit--) {
      if (!((x >> bit) & 1)) continue;
      if (!code[bit]) {
        code[bit] = x;
        pos[bit] = where;
        break;
      }
      if (pos[bit] < where) {
        [code[bit], x] = [x, code[bit]];
        [pos[bit], where] = [where, pos[bit]];
      }
      x ^= code[bit];
    }
    let rest = t;
    let left = right;
    for (let bit = 29; bit >= 0; bit--) {
      if (((rest >> bit) & 1) && code[bit]) {
        rest ^= code[bit];
        left = Math.min(left, pos[bit]);
      }
    }
    if (rest === 0 && (best === null || right - left + 1 < best[0])) best = [right - left + 1, left];
  }
  return best;
}

const found = shortestStretch(data[0], data[1], data.slice(2));
console.log(found === null ? "-1" : found.join(" "));
