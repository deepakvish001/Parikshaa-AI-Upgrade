const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// mood[i] is the mood of pot i + 1. Return the number of happy rows modulo 1000000007.
function shelfRows(n, mood) {
  const mod = 1000000007;
  if (n === 1) return 1;
  let ways = [0, 1, 2].map(() => new Float64Array(n + 3));
  if (mood[0] !== "P") {
    ways[0][1] = 1;
    ways[1][1] = 2;
  }
  for (let i = 1; i < n; i++) {
    const kind = mood[i];
    const next = [0, 1, 2].map(() => new Float64Array(n + 3));
    const top = Math.min(i, n - i) + 1;
    for (let w = 0; w < 3; w++) {
      const open = 2 - w;
      for (let k = 1; k <= top; k++) {
        const v = ways[w][k];
        if (!v) continue;
        if (kind !== "P") {
          next[w][k + 1] = (next[w][k + 1] + v * (k + 1 - w)) % mod;
          if (open) next[w + 1][k + 1] = (next[w + 1][k + 1] + v * open) % mod;
        }
        if (kind !== "S") {
          next[w][k - 1] = (next[w][k - 1] + v * (k - 1)) % mod;
          if (open) next[w + 1][k] = (next[w + 1][k] + v * open) % mod;
        }
        if (kind === "A") next[w][k] = (next[w][k] + v * (2 * k - w)) % mod;
      }
    }
    ways = next;
  }
  return ways[2][1];
}

console.log(shelfRows(Number(data[0]), data[1]));
