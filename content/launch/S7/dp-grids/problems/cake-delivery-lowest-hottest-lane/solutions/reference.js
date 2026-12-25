const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function coolestPeak(temp) {
  const m = temp[0].length;
  const peak = new Array(m).fill(1e7);
  peak[0] = 0;
  for (const row of temp) {
    for (let c = 0; c < m; c++) {
      const before = c > 0 ? Math.min(peak[c], peak[c - 1]) : peak[0];
      peak[c] = Math.max(row[c], before);
    }
  }
  return peak[m - 1];
}

const [n, m] = data;
const temp = [];
for (let i = 0; i < n; i++) temp.push(data.slice(2 + i * m, 2 + (i + 1) * m));
console.log(coolestPeak(temp));
