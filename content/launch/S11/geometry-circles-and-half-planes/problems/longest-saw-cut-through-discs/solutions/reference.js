const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// discs[i] is [y, r]. Return the largest total length.
function bestCut(discs) {
  const marks = discs.flatMap(([y, r]) => [y - r, y + r]).sort((p, q) => p - q);
  let best = 0;
  for (let g = 0; g + 1 < marks.length; g++) {
    if (marks[g] === marks[g + 1]) continue;
    const inside = discs.filter(([y, r]) => y - r <= marks[g] && y + r >= marks[g + 1]);
    if (inside.length === 0) continue;
    let a = marks[g], b = marks[g + 1];
    for (let step = 0; step < 50; step++) {
      const t = (a + b) / 2;
      let slope = 0;
      for (const [y, r] of inside) slope += (y - t) / Math.sqrt(r * r - (t - y) * (t - y));
      if (slope > 0) a = t;
      else b = t;
    }
    const t = (a + b) / 2;
    let total = 0;
    for (const [y, r] of inside) total += 2 * Math.sqrt(Math.max(0, r * r - (t - y) * (t - y)));
    best = Math.max(best, total);
  }
  return best;
}

const discs = [];
for (let i = 0; i < data[0]; i++) discs.push([data[1 + 2 * i], data[2 + 2 * i]]);
console.log(bestCut(discs).toFixed(9));
