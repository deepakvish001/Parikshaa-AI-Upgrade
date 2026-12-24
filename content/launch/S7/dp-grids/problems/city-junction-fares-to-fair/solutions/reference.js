const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function cheapestTrip(east, south) {
  const n = east.length;
  const m = east[0].length + 1;
  const cost = new Array(m).fill(0);
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < m; c++) {
      const north = r > 0 ? cost[c] + south[r - 1][c] : 1e9;
      const west = c > 0 ? cost[c - 1] + east[r][c - 1] : 1e9;
      cost[c] = r + c > 0 ? Math.min(north, west) : 0;
    }
  }
  return cost[m - 1];
}

const [n, m] = data;
let at = 2;
const east = [];
const south = [];
for (let r = 0; r < n; r++, at += m - 1) east.push(data.slice(at, at + m - 1));
for (let r = 0; r + 1 < n; r++, at += m) south.push(data.slice(at, at + m));
console.log(cheapestTrip(east, south));
