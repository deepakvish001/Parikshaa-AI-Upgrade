const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the largest number of combos around the ring.
function mostCombos(a) {
  const n = a.length;
  const total = (t) => {
    let rest = a[0] - t, got = t;
    for (let i = 1; i < n; i++) {
      const cap = i === n - 1 ? a[i] - t : a[i];
      const x = Math.min(rest, cap);
      got += x;
      rest = cap - x;
    }
    return got;
  };
  let lo = 0, hi = Math.min(a[0], a[n - 1]);
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (total(mid + 1) > total(mid)) lo = mid + 1;
    else hi = mid;
  }
  return total(lo);
}

console.log(String(mostCombos(data.slice(1))));
