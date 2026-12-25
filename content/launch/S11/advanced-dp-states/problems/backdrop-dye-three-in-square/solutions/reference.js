const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// h rows, w columns, k dyes. Return the number of valid backdrops, mod 1000000007.
function paintBackdrops(h, w, k) {
  const mod = 1000000007;
  const prod = (x, y) => ((x * (y >>> 16)) % mod * 65536 + x * (y & 65535)) % mod;
  let ways = new Map([[0, 1]]);
  for (let j = 0; j < w; j++) {
    for (let i = 0; i < h; i++) {
      const nxt = new Map();
      for (const [code, v] of ways) {
        const s = [];
        let used = 0;
        for (let x = 0; x <= h; x++) {
          s.push((code >> (3 * x)) & 7);
          used = Math.max(used, s[x]);
        }
        const diag = s[0], same = s[i + 1], up = i ? s[i] : 0;
        for (let d = 1; d <= used + 1; d++) {
          const weight = d <= used ? 1 : k - used;
          if (weight <= 0 || d === same || (i && d === up)) continue;
          if (i && same && d !== diag && d !== up && d !== same && diag !== up && diag !== same && up !== same) continue;
          const after = s.slice();
          after[0] = i < h - 1 ? same : 0;
          after[i + 1] = d;
          const name = [0, 0, 0, 0, 0, 0, 0, 0, 0];
          let names = 0, next = 0;
          for (let x = 0; x <= h; x++) {
            const c = after[x];
            if (c && !name[c]) name[c] = ++names;
            next |= name[c] << (3 * x);
          }
          nxt.set(next, ((nxt.get(next) || 0) + prod(v, weight)) % mod);
        }
      }
      ways = nxt;
    }
  }
  let total = 0;
  for (const v of ways.values()) total = (total + v) % mod;
  return total;
}

console.log(paintBackdrops(data[0], data[1], data[2]));
