const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// tracks: pairs [a, b]. Return the villages of plan k, or [] if there is none.
// A k above 2^53 is rounded, but the number of plans is far below that.
function kthPlan(n, tracks, k) {
  const near = new Array(n).fill(0);
  for (const [a, b] of tracks) {
    near[a - 1] |= 1 << (b - 1);
    near[b - 1] |= 1 << (a - 1);
  }
  const size = 1 << n;
  const reach = new Int32Array(size);
  for (let mask = 1; mask < size; mask++) reach[mask] = reach[mask & (mask - 1)] | near[31 - Math.clz32(mask & -mask)];
  const ways = new Array(size).fill(0);
  ways[size - 1] = 1;
  for (let mask = size - 3; mask > 0; mask -= 2) {
    let total = 0;
    for (let rest = reach[mask] & ~mask; rest; rest &= rest - 1) total += ways[mask | (rest & -rest)];
    ways[mask] = total;
  }
  if (k > ways[1]) return [];
  const plan = [];
  for (let mask = 1; mask !== size - 1;) {
    let rest = reach[mask] & ~mask;
    while (k > ways[mask | (rest & -rest)]) {
      k -= ways[mask | (rest & -rest)];
      rest &= rest - 1;
    }
    mask |= rest & -rest;
    plan.push(32 - Math.clz32(rest & -rest));
  }
  return plan;
}

const n = data[0];
const m = data[1];
const tracks = [];
for (let i = 0; i < m; i++) tracks.push([data[3 + 2 * i], data[4 + 2 * i]]);
const plan = kthPlan(n, tracks, data[2]);
console.log(plan.length ? plan.join(" ") : "-1");
