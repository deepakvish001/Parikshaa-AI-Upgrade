const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// cost[i][j] is 0 for sacks. Return the smallest total cost.
function lanternCost(n, m, cost) {
  const far = 1e18;
  const size = 3 ** m;
  // plain, bright, owed: the current row has nothing yet, a lantern, an open promise
  const plain = new Float64Array(size).fill(far);
  const bright = new Float64Array(size).fill(far);
  const owed = new Float64Array(size).fill(far);
  plain[0] = 0;
  for (let i = 0; i < n; i++) {
    let step = 1;
    for (let j = 0; j < m; j++) {
      const price = cost[i][j];
      for (let base = 0; base < size; base += 3 * step) {
        for (let x = base; x < base + step; x++) {
          const y = x + step;
          const z = y + step;
          const a = plain[x];
          const c = plain[z];
          const quiet = Math.min(a, plain[y], bright[x], bright[y]);
          if (price > 0) {
            const open = Math.min(c, bright[z], owed[x], owed[y], owed[z]);
            plain[x] = far;
            plain[z] = Math.min(c, a);
            owed[x] = Math.min(owed[x], a);
            bright[y] = Math.min(bright[y], Math.min(quiet, open) + price);
          } else {
            plain[x] = quiet;
            plain[y] = plain[z] = far;
            bright[x] = bright[y] = bright[z] = far;
            owed[x] = owed[y] = owed[z] = far;
          }
        }
      }
      step *= 3;
    }
    for (let x = 0; x < size; x++) {
      plain[x] = Math.min(plain[x], bright[x], owed[x]);
      bright[x] = owed[x] = far;
    }
  }
  let best = far;
  for (let x = 0; x < size; x++) {
    let rest = x;
    while (rest > 0 && rest % 3 !== 2) rest = Math.floor(rest / 3);
    if (rest === 0) best = Math.min(best, plain[x]);
  }
  return best;
}

const [n, m] = data;
const cost = [];
for (let i = 0; i < n; i++) cost.push(data.slice(2 + i * m, 2 + i * m + m));
console.log(String(lanternCost(n, m, cost)));
