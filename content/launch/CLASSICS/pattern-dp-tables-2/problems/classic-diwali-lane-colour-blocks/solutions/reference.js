const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the smallest cost for exactly t blocks, or -1.
function minCost(t, colour, cost) {
  const m = cost[0].length;
  const none = 1e9;
  const fill = () => Array.from({ length: t + 1 }, () => new Array(m).fill(none));
  let best = fill();
  for (let i = 0; i < colour.length; i++) {
    const after = fill();
    for (let g = 1; g <= t; g++) {
      let top = none, second = none, where = -1;
      for (let c = 0; c < m; c++) {
        const v = best[g - 1][c];
        if (v < top) {
          second = top;
          top = v;
          where = c;
        } else if (v < second) {
          second = v;
        }
      }
      for (let c = 0; c < m; c++) {
        if (colour[i] && colour[i] !== c + 1) continue;
        const price = colour[i] ? 0 : cost[i][c];
        let fresh = c === where ? second : top;
        if (i === 0) fresh = g === 1 ? 0 : none;
        after[g][c] = Math.min(none, Math.min(best[g][c], fresh) + price);
      }
    }
    best = after;
  }
  const answer = Math.min(...best[t]);
  return answer >= none ? -1 : answer;
}

const [n, m, t] = data;
const colour = data.slice(3, 3 + n);
const cost = [];
for (let i = 0; i < n; i++) cost.push(data.slice(3 + n + i * m, 3 + n + (i + 1) * m));
console.log(String(minCost(t, colour, cost)));
