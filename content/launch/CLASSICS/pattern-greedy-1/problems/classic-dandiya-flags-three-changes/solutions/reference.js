const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function narrowestGap(a) {
  const b = Float64Array.from(a).sort();
  const n = b.length;
  if (n <= 4) return 0;
  let best = b[n - 1] - b[0];
  for (let low = 0; low < 4; low++) best = Math.min(best, b[n - 4 + low] - b[low]);
  return best;
}

console.log(String(narrowestGap(data.slice(1))));
