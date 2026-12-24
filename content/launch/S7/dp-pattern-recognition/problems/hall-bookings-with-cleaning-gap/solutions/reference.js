const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestFees(shows, g) {
  shows.sort((a, b) => a[1] - b[1]);
  const n = shows.length;
  const best = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) {
    const limit = shows[i][0] - g;
    let lo = 0, hi = i;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (shows[mid][1] <= limit) lo = mid + 1;
      else hi = mid;
    }
    best[i + 1] = Math.max(best[i], best[lo] + shows[i][2]);
  }
  return best[n];
}

const n = data[0];
const shows = [];
for (let i = 0; i < n; i++) shows.push(data.slice(2 + 3 * i, 5 + 3 * i));
console.log(bestFees(shows, data[1]));
