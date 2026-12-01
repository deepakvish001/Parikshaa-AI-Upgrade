const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Buy on day i, sell on day j, with 1 <= j - i <= k. For each j, the cheapest buy day in
// j - k .. j - 1 is a sliding window minimum: a deque of indices whose prices rise front to back.
function bestTrade(p, k) {
  const n = p.length;
  const dq = new Int32Array(n); // int[] deque: dq[head .. tail - 1]
  let head = 0;
  let tail = 0;
  let best = -Infinity;
  for (let j = 1; j < n; j++) {
    const i = j - 1; // day j - 1 becomes a possible buy day for j
    while (tail > head && p[dq[tail - 1]] >= p[i]) tail--; // not cheaper and older: useless
    dq[tail++] = i;
    while (dq[head] < j - k) head++; // too old: the khoya would spoil
    const profit = p[j] - p[dq[head]];
    if (profit > best) best = profit;
  }
  return best;
}

let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let q = 0; q < t; q++) {
  const n = Number(data[pos++]);
  const k = Number(data[pos++]);
  const p = new Array(n);
  for (let x = 0; x < n; x++) p[x] = Number(data[pos++]);
  out.push(String(bestTrade(p, k)));
}
process.stdout.write(out.join("\n") + "\n");
