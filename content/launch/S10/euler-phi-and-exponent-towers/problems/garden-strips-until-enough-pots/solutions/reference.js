const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return one K for each value in pots.
function plotsNeeded(n, pots) {
  const ds = [1];
  const phis = [1];
  let rest = n;
  for (let p = 2; rest > 1; p++) {
    if (p * p > rest) p = rest;
    if (rest % p !== 0) continue;
    const old = ds.length;
    let power = 1;
    let weight = p - 1;
    while (rest % p === 0) {
      rest /= p;
      power *= p;
      for (let i = 0; i < old; i++) {
        ds.push(ds[i] * power);
        phis.push(phis[i] * weight);
      }
      weight *= p;
    }
  }
  return pots.map((s) => {
    let lo = 1;
    let hi = s;
    while (lo < hi) {
      const mid = Math.floor((lo + hi) / 2);
      let total = 0;
      for (let i = 0; i < ds.length && total < s; i++) total += phis[i] * Math.floor(mid / ds[i]);
      if (total >= s) hi = mid;
      else lo = mid + 1;
    }
    return lo;
  });
}

console.log(plotsNeeded(data[0], data.slice(2)).join("\n"));
