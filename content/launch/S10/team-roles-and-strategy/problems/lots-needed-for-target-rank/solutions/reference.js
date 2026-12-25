const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return, for each target rank, the fewest further lots needed, or -1.
function lotsNeeded(s, p, t, e, d, solved, pen, targets) {
  const table = solved.map((x, j) => [x, pen[j]]).sort((a, b) => b[0] - a[0] || a[1] - b[1]);
  const order = d.slice().sort((a, b) => a - b);
  const ranks = [];
  let clock = t, penalty = p, have = s, k = 0;
  while (true) {
    let lo = 0, hi = table.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (table[mid][0] > have || (table[mid][0] === have && table[mid][1] < penalty)) lo = mid + 1;
      else hi = mid;
    }
    ranks.push(1 + lo);
    if (k === order.length || clock + order[k] > e) break;
    clock += order[k];
    penalty += clock;
    have++;
    k++;
  }
  return targets.map((r) => {
    let lo = 0, hi = ranks.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (ranks[mid] <= r) hi = mid;
      else lo = mid + 1;
    }
    return lo < ranks.length ? lo : -1;
  });
}

const [n, m, q, s, p, t, e] = data;
const d = data.slice(7, 7 + n);
const solved = [], pen = [];
for (let j = 0; j < m; j++) {
  solved.push(data[7 + n + 2 * j]);
  pen.push(data[8 + n + 2 * j]);
}
console.log(lotsNeeded(s, p, t, e, d, solved, pen, data.slice(7 + n + 2 * m)).join(" "));
