const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// lo and hi are BigInt. Return how many tickets in [lo, hi] are tearable, as a BigInt.
function tearable(lo, hi) {
  const exact = [];
  for (let r = 0; r < 19; r++) exact.push(new Array(172).fill(0n));
  exact[0][0] = 1n;
  for (let r = 1; r < 19; r++)
    for (let t = 0; t <= 9 * r; t++)
      for (let d = 0; d <= 9 && d <= t; d++) exact[r][t] += exact[r - 1][t - d];
  const halves = [null];
  for (let h = 1; h <= 81; h++) {
    const need = [new Array(h + 1).fill(0n)];
    for (let r = 1; r < 19; r++) {
      const row = new Array(h + 1).fill(0n);
      for (let a = 1; a <= h; a++) {
        let s = a <= 9 ? exact[r - 1][h] : 0n;
        for (let d = 0; d <= 9 && d < a; d++) s += need[r - 1][a - d];
        row[a] = s;
      }
      need.push(row);
    }
    halves.push(need);
  }
  const below = (n) => {
    const digits = n.toString();
    let total = 0n;
    for (let h = 1; h <= 81; h++) {
      let used = 0;
      let cut = false;
      for (let i = 0; i < digits.length; i++) {
        const r = digits.length - 1 - i;
        const x = Number(digits[i]);
        for (let d = 0; d < x; d++) {
          const s = used + d;
          if (cut || s === h) {
            if (s <= 2 * h) total += exact[r][2 * h - s];
          } else if (s < h) {
            total += halves[h][r][h - s];
          }
        }
        used += x;
        cut = cut || used === h;
        if (used > 2 * h || (used > h && !cut)) break;
      }
    }
    return total;
  };
  return below(hi + 1n) - below(lo);
}

console.log(String(tearable(BigInt(data[0]), BigInt(data[1]))));
