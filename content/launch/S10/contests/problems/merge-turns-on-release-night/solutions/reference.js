const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[i] commits and cap b[i] for each branch. Return the number of winning first moves.
function winningMoves(a, b) {
  let total = 0;
  for (let i = 0; i < a.length; i++) total ^= a[i] % (b[i] + 1);
  if (total === 0) return 0;
  let count = 0;
  for (let i = 0; i < a.length; i++) {
    const g = a[i] % (b[i] + 1);
    const t = g ^ total;
    if (t < g || (t <= b[i] && a[i] > b[i])) count++;
  }
  return count;
}

const n = data[0];
console.log(winningMoves(data.slice(1, 1 + n), data.slice(1 + n)));
