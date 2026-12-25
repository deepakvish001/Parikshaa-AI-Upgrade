const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the number of ways modulo 998244353.
function countRings(h, w, k, floor) {
  const MOD = 998244353;
  // key = profile * 32 + rings; it stays below 2^27
  let ways = new Map([[0, 1]]);
  for (let r = 0; r < h; r++) {
    const start = new Map();
    for (const [key, v] of ways) start.set(((key >> 5) << 7) | (key & 31), v);
    ways = start;
    for (let c = 0; c < w; c++) {
      const free = floor[r][c] === ".";
      const right = c + 1 < w && floor[r][c + 1] === ".";
      const down = r + 1 < h && floor[r + 1][c] === ".";
      const shift = 2 * c + 5;
      const next = new Map();
      const put = (key, value) => next.set(key, ((next.get(key) || 0) + value) % MOD);
      for (const [key, value] of ways) {
        const x = (key >> shift) & 3, y = (key >> (shift + 2)) & 3;
        const base = key - (x << shift) - (y << (shift + 2));
        if (!free) {
          if (!x && !y) put(base, value);
        } else if (!x && !y) {
          if (right && down) put(base + (1 << shift) + (2 << (shift + 2)), value);
        } else if (!x || !y) {
          if (down) put(base + ((x + y) << shift), value);
          if (right) put(base + ((x + y) << (shift + 2)), value);
        } else if (x === 1 && y === 1) {
          let depth = 1, at = shift + 2;
          while (depth) {
            at += 2;
            const plug = (base >> at) & 3;
            depth += (plug === 1) - (plug === 2);
          }
          put(base - (1 << at), value);
        } else if (x === 2 && y === 2) {
          let depth = 1, at = shift;
          while (depth) {
            at -= 2;
            const plug = (base >> at) & 3;
            depth += (plug === 2) - (plug === 1);
          }
          put(base + (1 << at), value);
        } else if (x === 2) {
          put(base, value);
        } else if ((key & 31) < k) {
          put(base + 1, value); // the two ends of one cable meet: a ring closes
        }
      }
      ways = next;
    }
  }
  return ways.get(k) || 0;
}

const [h, w, k] = data.slice(0, 3).map(Number);
console.log(countRings(h, w, k, data.slice(3, 3 + h)));
