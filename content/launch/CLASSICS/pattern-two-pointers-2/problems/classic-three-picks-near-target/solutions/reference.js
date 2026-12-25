const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the total of three different players that is closest to target.
function closestTotal(score, target) {
  const s = Float64Array.from(score).sort();
  const n = s.length;
  let best = s[0] + s[1] + s[2];
  let far = Math.abs(best - target);
  for (let i = 0; i < n - 2; i++) {
    let lo = i + 1;
    let hi = n - 1;
    while (lo < hi) {
      const total = s[i] + s[lo] + s[hi];
      const d = Math.abs(total - target);
      if (d < far || (d === far && total < best)) {
        best = total;
        far = d;
      }
      if (total < target) lo++;
      else hi--;
    }
  }
  return best;
}

console.log(String(closestTotal(data.slice(2), data[1])));
