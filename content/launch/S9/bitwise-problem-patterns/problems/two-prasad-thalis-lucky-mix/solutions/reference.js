const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// each query is [a, b, k], all BigInt. Return the fewest ladoos to add for each.
function fewestLadoos(queries) {
  const answers = [];
  for (const [a, b, k] of queries) {
    let best = [0n, null, null, null];
    for (let bit = 60n; bit >= 0n; bit--) {
      const lowA = Number((a >> bit) & 1n), lowB = Number((b >> bit) & 1n), one = Number((k >> bit) & 1n);
      const after = [null, null, null, null];
      for (let state = 0; state < 4; state++) {
        if (best[state] === null) continue;
        for (let x = 0; x < 2; x++) {
          const y = x ^ one;
          if ((!(state & 1) && x < lowA) || (!(state & 2) && y < lowB)) continue;
          const to = state | (x > lowA ? 1 : 0) | (y > lowB ? 2 : 0);
          const value = 2n * best[state] + ((x & y) ? 1n : 0n);
          if (after[to] === null || value < after[to]) after[to] = value;
        }
      }
      best = after;
    }
    let shared = null;
    for (const v of best) if (v !== null && (shared === null || v < shared)) shared = v;
    answers.push(k + 2n * shared - a - b);
  }
  return answers;
}

const q = Number(data[0]);
const queries = [];
for (let i = 0; i < q; i++) queries.push(data.slice(1 + 3 * i, 4 + 3 * i).map(BigInt));
console.log(fewestLadoos(queries).join("\n"));
