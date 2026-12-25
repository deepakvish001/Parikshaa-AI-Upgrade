const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const LIMIT = 100;
const common = (x, y) => (y === 0 ? x : common(y, x % y));

// Job i has period p[i] and first minute a[i]. Return the number of colliding pairs.
function collidingPairs(p, a) {
  const cnt = Array.from({ length: LIMIT + 1 }, (_, x) => new Array(x).fill(0));
  for (let i = 0; i < p.length; i++) cnt[p[i]][a[i] % p[i]]++;
  let total = 0;
  for (let x = 1; x <= LIMIT; x++) {
    for (const c of cnt[x]) total += (c * (c - 1)) / 2;
    for (let y = x + 1; y <= LIMIT; y++) {
      const g = common(x, y);
      const left = new Array(g).fill(0);
      const right = new Array(g).fill(0);
      for (let r = 0; r < x; r++) left[r % g] += cnt[x][r];
      for (let r = 0; r < y; r++) right[r % g] += cnt[y][r];
      for (let r = 0; r < g; r++) total += left[r] * right[r];
    }
  }
  return total;
}

const n = data[0];
console.log(String(collidingPairs(data.slice(1, 1 + n), data.slice(1 + n))));
