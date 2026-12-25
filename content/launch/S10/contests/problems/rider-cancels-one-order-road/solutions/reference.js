const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function rideCost(low, high) {
  const left = Math.max(0, -low), right = Math.max(0, high);
  return left + right + Math.min(left, right);
}

function shortestRide(x) {
  if (x.length === 1) return 0;
  let lo1 = Infinity, lo2 = Infinity, hi1 = -Infinity, hi2 = -Infinity;
  for (const v of x) {
    if (v < lo1) { lo2 = lo1; lo1 = v; } else if (v < lo2) lo2 = v;
    if (v > hi1) { hi2 = hi1; hi1 = v; } else if (v > hi2) hi2 = v;
  }
  return Math.min(rideCost(lo2, hi1), rideCost(lo1, hi2));
}

console.log(String(shortestRide(data.slice(1, data[0] + 1))));
