const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [number of pairs, smallest b - a], or [0, -1].
function routePairs(g, l, lo, hi) {
  if (l % g) return [0, -1];
  const n = l / g;
  let found = 0, gap = -1;
  for (let p = 1; p * p <= n; p++) {
    if (n % p === 0) {
      const q = n / p;
      let x = p, y = q;
      while (y) [x, y] = [y, x % y];
      if (x === 1 && lo <= g * p && g * q <= hi) {
        found++;
        gap = g * (q - p);
      }
    }
  }
  return [found, gap];
}

console.log(routePairs(data[0], data[1], data[2], data[3]).join(" "));
