const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the smallest possible largest share.
function fairShare(bags, k) {
  const n = bags.length;
  const full = 1 << n;
  const total = new Int32Array(full);
  for (let mask = 1; mask < full; mask++) {
    const low = mask & -mask;
    total[mask] = total[mask ^ low] + bags[31 - Math.clz32(low)];
  }
  let best = total.slice();
  for (let child = 1; child < k; child++) {
    const now = best.slice();
    for (let mask = 1; mask < full; mask++) {
      for (let sub = mask; sub; sub = (sub - 1) & mask) {
        const part = Math.max(total[sub], best[mask ^ sub]);
        if (part < now[mask]) now[mask] = part;
      }
    }
    best = now;
  }
  return best[full - 1];
}

console.log(fairShare(data.slice(2), data[1]));
