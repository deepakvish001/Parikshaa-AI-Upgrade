const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// up[i], w[i] for i = 2..n and gas[i] for i = 1..n. Return the least cost.
function leastSealing(n, up, w, gas) {
  const bag = Array.from({ length: n + 1 }, () => ({ table: new Map(), off: 0, top: 0 }));
  let total = 0;
  for (let v = n; v >= 1; v--) {
    let mine = bag[v];
    let pull = mine.top;
    if (gas[v]) {
      pull = Math.max(0, (mine.table.get(gas[v]) ?? 0) + mine.off);
      mine = { table: new Map([[gas[v], w[v]]]), off: 0, top: w[v] };
    } else if (mine.top > w[v]) {
      mine.off -= mine.top - w[v];
      mine.top = w[v];
    }
    total -= pull;
    if (v === 1) break;
    total += mine.top;
    let big = bag[up[v]];
    if (mine.table.size > big.table.size) [mine, big] = [big, mine];
    for (const [kind, raw] of mine.table) {
      const extra = raw + mine.off;
      if (extra <= 0) continue;
      const now = Math.max(0, (big.table.get(kind) ?? -big.off) + big.off) + extra;
      big.table.set(kind, now - big.off);
      big.top = Math.max(big.top, now);
    }
    bag[up[v]] = big;
    bag[v] = null;
  }
  return total;
}

const n = data[0];
const gas = [0, ...data.slice(1, n + 1)];
const up = [0, 0];
const w = [0, 0];
for (let i = 2; i <= n; i++) {
  up.push(data[n + 1 + 2 * (i - 2)]);
  w.push(data[n + 2 + 2 * (i - 2)]);
}
console.log(String(leastSealing(n, up, w, gas)));
