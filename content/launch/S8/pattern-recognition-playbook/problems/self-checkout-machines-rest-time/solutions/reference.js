const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the fewest seconds to scan B books. Every value stays below 2^53.
function fastestCheckout(t, B, c, r) {
  const enough = (T) => {
    let books = 0;
    for (const x of t) {
      const block = c * x + r;
      const full = Math.floor(T / block);
      books += full * c + Math.min(c, Math.floor((T - full * block) / x));
      if (books >= B) return true;
    }
    return false;
  };
  let quick = t[0];
  for (const x of t) quick = Math.min(quick, x);
  let low = 0, high = B * quick + Math.floor((B - 1) / c) * r;
  while (high - low > 1) {
    const mid = Math.floor((low + high) / 2);
    if (enough(mid)) high = mid;
    else low = mid;
  }
  return high;
}

const [m, B, c, r, ...t] = data;
console.log(String(fastestCheckout(t, B, c, r)));
