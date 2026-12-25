const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function longestBlock(n, c, limit, a, d) {
  const plays = new Map();
  let total = 0, left = 0, best = 0;
  for (let right = 0; right < n; right++) {
    const x = a[right];
    plays.set(x, (plays.get(x) || 0) + 1);
    total += d[right];
    while (plays.get(x) > c || total > limit) {
      plays.set(a[left], plays.get(a[left]) - 1);
      total -= d[left];
      left++;
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
}

const [n, c, limit] = data;
console.log(longestBlock(n, c, limit, data.slice(3, 3 + n), data.slice(3 + n)));
