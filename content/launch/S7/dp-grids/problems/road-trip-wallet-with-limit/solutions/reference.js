const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// change[i][j] is the change of money in town (i, j). Return the smallest start, or -1.
function startMoney(change, cap) {
  const n = change.length;
  const m = change[0].length;
  const closed = cap + 1;
  const need = new Array(m).fill(closed);
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      let after = Math.min(need[j], j + 1 < m ? need[j + 1] : closed);
      if (i === n - 1 && j === m - 1) after = 0;
      const before = Math.max(0, after - change[i][j]);
      need[j] = after <= cap && before <= cap ? before : closed;
    }
  }
  return need[0] <= cap ? need[0] : -1;
}

const n = data[0];
const m = data[1];
const change = [];
for (let i = 0; i < n; i++) change.push(data.slice(3 + i * m, 3 + (i + 1) * m));
console.log(startMoney(change, data[2]));
