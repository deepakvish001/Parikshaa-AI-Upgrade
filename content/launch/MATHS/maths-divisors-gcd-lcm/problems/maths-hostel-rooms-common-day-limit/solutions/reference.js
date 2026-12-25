function common(x, y) {
  while (y) { const t = x % y; x = y; y = t; }
  return x;
}

function longestBlock(p, limit) {
  let ends = [];
  let best = 0;
  for (let r = 0; r < p.length; r++) {
    const x = p[r];
    const fresh = [];
    if (x <= limit) fresh.push([x, r]);
    for (const [old, start] of ends) {
      const factor = x / common(old, x);
      if (old > Math.floor(limit / factor)) continue;
      const value = old * factor;
      if (fresh.length && fresh[fresh.length - 1][0] === value) fresh[fresh.length - 1][1] = start;
      else fresh.push([value, start]);
    }
    ends = fresh;
    if (ends.length) best = Math.max(best, r - ends[ends.length - 1][1] + 1);
  }
  return best;
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
console.log(longestBlock(data.slice(2), data[1]));
