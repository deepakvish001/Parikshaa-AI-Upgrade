const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function narrowestBanner(len) {
  let total = 0;
  const groups = new Map();
  for (const x of len) {
    total += x + 1;
    groups.set(x + 1, (groups.get(x + 1) || 0) + 1);
  }
  const half = Math.floor(total / 2);
  const reach = new Uint32Array((half >>> 5) + 1);
  reach[0] = 1;
  for (const [value, howMany] of groups) {
    let count = howMany;
    for (let size = 1; count > 0; size *= 2) {
      const take = Math.min(size, count);
      count -= take;
      const s = take * value;
      if (s > half) continue;
      const q = s >>> 5;
      const r = s & 31;
      for (let w = reach.length - 1; w >= q; w--) {
        let v = reach[w - q] << r;
        if (r > 0 && w > q) v |= reach[w - q - 1] >>> (32 - r);
        reach[w] |= v;
      }
    }
  }
  let a = half;
  while (((reach[a >>> 5] >>> (a & 31)) & 1) === 0) a--;
  return total - a - 1;
}

console.log(narrowestBanner(data.slice(1, 1 + data[0])));
