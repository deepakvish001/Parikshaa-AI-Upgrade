const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const IMPOSSIBLE = -Infinity;

// Number the groups 1, 2, ... in the order of the border. Returns the packed groups and how many there are.
function packed(groups) {
  const name = new Array(10).fill(0);
  let used = 0;
  let key = 0;
  groups.forEach((g, t) => {
    if (g && !name[g]) name[g] = ++used;
    key |= name[g] << (3 * t);
  });
  return [key, used];
}

// Return the largest profit with exactly k pockets, or IMPOSSIBLE.
function bestPurchase(r, c, k, profit) {
  // a state is 3 bits a plot and one bit for the diagonal plot
  const rowOf = (table, key) => {
    if (!table.has(key)) table.set(key, new Array(k + 1).fill(IMPOSSIBLE));
    return table.get(key);
  };
  let layer = new Map();
  rowOf(layer, 0)[0] = 0;
  let best = IMPOSSIBLE;
  for (let i = 0; i < r; i++) {
    for (let j = 0; j < c; j++) {
      const gain = profit[i][j];
      const following = new Map();
      for (const [state, row] of layer) {
        const diagonal = (state >> 21) & 1;
        const groups = [];
        for (let t = 0; t < c; t++) groups.push((state >> (3 * t)) & 7);
        const up = groups[j];
        const left = j > 0 ? groups[j - 1] : 0;
        const before = up > 0 && j < c - 1 ? 1 << 21 : 0; // the plot above is the next plot's diagonal
        if (up === 0 || groups.filter((g) => g === up).length > 1) {
          groups[j] = 0;
          const to = rowOf(following, packed(groups)[0] | before);
          for (let p = 0; p <= k; p++) to[p] = Math.max(to[p], row[p]);
        }
        const joined = groups.map((g) => (g && (g === up || g === left) ? 9 : g));
        joined[j] = 9;
        const pocket = up > 0 && up === left && !diagonal ? 1 : 0;
        const [key, parts] = packed(joined);
        const to = rowOf(following, key | before);
        for (let p = 0; p + pocket <= k; p++) to[p + pocket] = Math.max(to[p + pocket], row[p] + gain);
        if (parts === 1) best = Math.max(best, to[k]);
      }
      layer = following;
    }
  }
  return best;
}

const [r, c, k] = data;
const profit = [];
for (let i = 0; i < r; i++) profit.push(data.slice(3 + i * c, 3 + i * c + c));
const best = bestPurchase(r, c, k, profit);
console.log(best === IMPOSSIBLE ? "IMPOSSIBLE" : String(best));
