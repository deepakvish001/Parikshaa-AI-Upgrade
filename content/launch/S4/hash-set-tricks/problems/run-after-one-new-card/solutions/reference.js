const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const have = new Set();   // repeats collapse into 1 entry
for (let i = 1; i <= n; i++) have.add(data[i]);
const endLen = new Map();   // last number of a chain -> its length
const starts = [];          // [first number, length] of every chain
for (const x of have) {
  if (!have.has(x - 1)) {   // x starts a chain: walk up from here only
    let y = x;
    while (have.has(y + 1)) y++;
    const length = y - x + 1;
    endLen.set(y, length);
    starts.push([x, length]);
  }
}
let best = 0;
for (const [x, length] of starts) {
  let cand = length + 1;   // buy the number just after this chain
  const left = endLen.get(x - 2) || 0;   // a chain that ends exactly 1 missing number before x
  if (left > 0) cand = left + 1 + length;   // buy x - 1 and join the 2 chains
  best = Math.max(best, cand);
}
process.stdout.write(best + "\n");
