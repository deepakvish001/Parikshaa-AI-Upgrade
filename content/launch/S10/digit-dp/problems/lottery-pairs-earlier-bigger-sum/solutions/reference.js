const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// n is the number N as a string. Return the count modulo 1000000007.
function countUpsets(n) {
  const MOD = 1000000007;
  const off = 9 * n.length;
  const size = 2 * off + 1;
  const make = () => [0, 1, 2, 3].map(() => new Array(size).fill(0));
  let ways = make();
  ways[2][off] = 1;
  for (const ch of n) {
    const top = Number(ch);
    const nxt = make();
    for (let s = 0; s < 4; s++) {
      const tight = s >> 1;
      const less = s & 1;
      const moves = [0, 1, 2, 3].map(() => new Array(19).fill(0));
      for (let dy = 0; dy <= (tight ? top : 9); dy++)
        for (let dx = 0; dx <= (less ? 9 : dy); dx++) {
          const t = (tight && dy === top ? 2 : 0) + (less || dx < dy ? 1 : 0);
          moves[t][dx - dy + 9]++;
        }
      for (let t = 0; t < 4; t++)
        for (let k = -9; k <= 9; k++) {
          const weight = moves[t][k + 9];
          if (!weight) continue;
          for (let j = 0; j < size; j++) {
            if (j + k < 0 || j + k >= size) continue;
            nxt[t][j + k] = (nxt[t][j + k] + weight * ways[s][j]) % MOD;
          }
        }
    }
    ways = nxt;
  }
  let total = 0;
  for (let s = 1; s < 4; s += 2) for (let j = off + 1; j < size; j++) total = (total + ways[s][j]) % MOD;
  return total;
}

console.log(countUpsets(data[0]));
