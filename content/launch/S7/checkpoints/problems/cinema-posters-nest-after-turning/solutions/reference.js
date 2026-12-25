const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function longestNest(a, b) {
  const posters = a.map((x, i) => [Math.min(x, b[i]), Math.max(x, b[i])]);
  posters.sort((p, q) => p[0] - q[0] || q[1] - p[1]);
  const tail = [];
  for (const [, side] of posters) {
    let lo = 0, hi = tail.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (tail[mid] < side) lo = mid + 1;
      else hi = mid;
    }
    tail[lo] = side;
  }
  return tail.length;
}

const a = [], b = [];
for (let i = 0; i < data[0]; i++) {
  a.push(data[1 + 2 * i]);
  b.push(data[2 + 2 * i]);
}
console.log(longestNest(a, b));
