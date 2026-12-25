const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Villager i can come at s[i] and stays until e[i]. Return the count, or -1.
function fewestWatchers(n, L, h, s, e) {
  const shifts = s.map((from, i) => [from, e[i]]).sort((a, b) => a[0] - b[0]);
  let at = 0;
  let end = 0;
  let best = 0;
  let count = 0;
  while (end < L) {
    const limit = count ? end - h : 0;
    while (at < n && shifts[at][0] <= limit) {
      best = Math.max(best, shifts[at][1]);
      at++;
    }
    if (best <= end) return -1;
    end = best;
    count++;
  }
  return count;
}

const [n, L, h] = data;
const s = [];
const e = [];
for (let i = 0; i < n; i++) {
  s.push(data[3 + 2 * i]);
  e.push(data[4 + 2 * i]);
}
console.log(fewestWatchers(n, L, h, s, e));
