const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function leastClimb(h) {
  const r = h.length, c = h[0].length;
  const cost = new Array(c).fill(0);
  for (let i = 0; i < r; i++) {
    for (let j = 0; j < c; j++) {
      if (i === 0 && j === 0) continue;
      const above = i ? cost[j] + Math.max(0, h[i][j] - h[i - 1][j]) : Infinity;
      const left = j ? cost[j - 1] + Math.max(0, h[i][j] - h[i][j - 1]) : Infinity;
      cost[j] = Math.min(above, left);
    }
  }
  return cost[c - 1];
}

const r = data[0], c = data[1];
const h = [];
for (let i = 0; i < r; i++) h.push(data.slice(2 + i * c, 2 + (i + 1) * c));
console.log(leastClimb(h));
