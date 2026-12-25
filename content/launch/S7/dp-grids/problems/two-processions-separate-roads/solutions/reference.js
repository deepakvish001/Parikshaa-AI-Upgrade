const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// boxes[i][j] is the money at the crossing in row i, column j. Return the best total.
function bestDonations(boxes) {
  const n = boxes.length;
  const m = boxes[0].length;
  const none = -1e9;
  const make = () => Array.from({ length: n + 1 }, () => new Array(n + 1).fill(none));
  let best = make();
  best[1][1] = boxes[0][0];
  for (let step = 1; step < n + m - 2; step++) {
    const next = make();
    const first = Math.max(0, step - m + 1);
    const last = Math.min(n - 1, step);
    for (let a = first; a <= last; a++) {
      for (let b = a + 1; b <= last; b++) {
        const top = step === 1 ? best[1][1] : Math.max(best[a + 1][b + 1], best[a][b + 1], best[a + 1][b], best[a][b]);
        next[a + 1][b + 1] = top + boxes[a][step - a] + boxes[b][step - b];
      }
    }
    best = next;
  }
  let top = none;
  for (const row of best) for (const v of row) top = Math.max(top, v);
  return top + boxes[n - 1][m - 1];
}

const n = data[0];
const m = data[1];
const boxes = [];
for (let i = 0; i < n; i++) boxes.push(data.slice(2 + i * m, 2 + (i + 1) * m));
console.log(bestDonations(boxes));
