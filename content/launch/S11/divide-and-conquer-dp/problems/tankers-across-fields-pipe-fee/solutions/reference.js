const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Field i costs fee[i] once; blocks[i] is a list of [loads, rate]. Return the largest total.
function bestEarning(m, W, fee, blocks) {
  let old = new Float64Array(W + 1);
  let now, gain, sz;
  const solve = (lo, hi, a, b) => {
    if (lo > hi) return;
    const x = (lo + hi) >> 1;
    let pick = a;
    let top = -Infinity;
    for (let y = Math.max(a, x - sz); y <= b && y < x; y++) {
      const value = old[y] + gain[x - y];
      if (value > top) { top = value; pick = y; }
    }
    if (top > now[x]) now[x] = top;
    solve(lo, x - 1, a, pick);
    solve(x + 1, hi, pick, b);
  };
  for (let i = 0; i < m; i++) {
    gain = [-fee[i]];
    for (const [loads, rate] of blocks[i]) for (let j = 0; j < loads; j++) gain.push(gain[gain.length - 1] + rate);
    sz = gain.length - 1;
    now = old.slice();
    solve(1, W, 0, W - 1);
    old = now;
  }
  return old[W];
}

let at = 0;
const next = () => data[at++];
const m = next();
const W = next();
const fee = [];
const blocks = [];
for (let i = 0; i < m; i++) {
  fee.push(next());
  const s = next();
  const list = [];
  for (let j = 0; j < s; j++) list.push([next(), next()]);
  blocks.push(list);
}
console.log(String(bestEarning(m, W, fee, blocks)));
