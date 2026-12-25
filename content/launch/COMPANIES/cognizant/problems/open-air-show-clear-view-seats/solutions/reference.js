const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function clearViews(height) {
  const m = height[0].length;
  const tallest = new Array(m).fill(0);
  let total = 0;
  for (const row of height) {
    for (let c = 0; c < m; c++) {
      let front = tallest[c];
      if (c > 0) front = Math.max(front, tallest[c - 1]);
      if (c + 1 < m) front = Math.max(front, tallest[c + 1]);
      if (row[c] > front) total++;
    }
    for (let c = 0; c < m; c++) tallest[c] = Math.max(tallest[c], row[c]);
  }
  return total;
}

const [n, m] = data;
const height = [];
for (let r = 0; r < n; r++) height.push(data.slice(2 + r * m, 2 + (r + 1) * m));
console.log(String(clearViews(height)));
