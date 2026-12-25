const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// lo and hi are strings of the same length. Return the count modulo 1000000007.
function countBothWays(lo, hi) {
  const MOD = 1000000007;
  const w = lo.length;
  let ways = new Array(36).fill(0);
  ways[(1 * 2 + 1) * 9 + 4] = 1;
  for (let i = 0; i < w; i++) {
    const low = Number(lo[i]);
    const high = Number(hi[i]);
    const mirrorLow = Number(lo[w - 1 - i]);
    const mirrorHigh = Number(hi[w - 1 - i]);
    const nxt = new Array(36).fill(0);
    for (let s = 0; s < 36; s++) {
      if (!ways[s]) continue;
      const tl = Math.floor(s / 18);
      const th = Math.floor(s / 9) % 2;
      const a = Math.floor((s % 9) / 3);
      const b = s % 3;
      for (let d = tl ? low : 0; d <= (th ? high : 9); d++) {
        const na = d === mirrorLow ? a : d > mirrorLow ? 2 : 0;
        const nb = d === mirrorHigh ? b : d > mirrorHigh ? 2 : 0;
        const t = ((tl && d === low ? 2 : 0) + (th && d === high ? 1 : 0)) * 9 + na * 3 + nb;
        nxt[t] = (nxt[t] + ways[s]) % MOD;
      }
    }
    ways = nxt;
  }
  let total = 0;
  for (let s = 0; s < 36; s++) if (Math.floor((s % 9) / 3) >= 1 && s % 3 <= 1) total = (total + ways[s]) % MOD;
  return total;
}

console.log(countBothWays(data[0], data[1]));
