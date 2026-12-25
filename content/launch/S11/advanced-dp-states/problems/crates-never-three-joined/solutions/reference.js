const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function placeCrates(grid) {
  const MOD = 1000000007;
  const w = grid[0].length;
  const size = 1 << (2 * w);
  let best = new Int32Array(size).fill(-1);
  let ways = new Int32Array(size);
  let nb = new Int32Array(size);
  let nw = new Int32Array(size);
  best[0] = 0;
  ways[0] = 1;
  for (const row of grid) {
    for (let c = 0; c < w; c++) {
      const shift = 2 * c;
      nb.fill(-1);
      for (let state = 0; state < size; state++) {
        if (best[state] < 0) continue;
        const above = (state >> shift) & 3;
        const left = c ? (state >> (shift - 2)) & 3 : 0;
        const cleared = state & ~(3 << shift);
        const choices = row[c] === "." && above !== 2 && left !== 2 && !(above && left) ? 2 : 1;
        for (let pick = 0; pick < choices; pick++) {
          let key = cleared;
          const total = best[state] + pick;
          if (pick) key = left ? (cleared & ~(3 << (shift - 2))) | (10 << (shift - 2)) : cleared | ((above ? 2 : 1) << shift);
          if (nb[key] < total) {
            nb[key] = total;
            nw[key] = ways[state];
          } else if (nb[key] === total) nw[key] = (nw[key] + ways[state]) % MOD;
        }
      }
      [best, nb] = [nb, best];
      [ways, nw] = [nw, ways];
    }
  }
  let top = 0;
  let total = 0;
  for (const x of best) top = Math.max(top, x);
  for (let s = 0; s < size; s++) if (best[s] === top) total = (total + ways[s]) % MOD;
  return [top, total];
}

console.log(placeCrates(data.slice(2)).join(" "));
