const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Sort by start and glue overlapping or touching shifts: disjoint covered blocks [s, e).
function mergeShifts(shifts) {
  shifts.sort((x, y) => x[0] - y[0]);
  const blocks = [];
  for (const [a, b] of shifts) {
    if (blocks.length > 0 && a <= blocks[blocks.length - 1][1]) {
      const last = blocks[blocks.length - 1];
      if (b > last[1]) last[1] = b;
    } else {
      blocks.push([a, b]);
    }
  }
  return blocks;
}

function bestCover(shifts, T, D) {
  const blocks = mergeShifts(shifts);
  const k = blocks.length;
  const pre = [0];
  for (const [s, e] of blocks) pre.push(pre[pre.length - 1] + e - s);
  // covered minutes in [0, p)
  const coveredBefore = (p) => {
    let lo = 0, hi = k;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (blocks[mid][0] <= p) lo = mid + 1;
      else hi = mid;
    }
    if (lo === 0) return 0;
    return pre[lo - 1] + Math.min(blocks[lo - 1][1], p) - blocks[lo - 1][0];
  };
  const cand = [0, T - D];
  for (const [s, e] of blocks) {
    if (e <= T - D) cand.push(e);
    if (s - D >= 0) cand.push(s - D);
  }
  let least = D;
  for (const x of cand) least = Math.min(least, coveredBefore(x + D) - coveredBefore(x));
  return pre[k] + D - least;
}

const n = Number(data[0]), T = Number(data[1]), D = Number(data[2]);
const shifts = [];
for (let i = 0; i < n; i++) shifts.push([Number(data[3 + 2 * i]), Number(data[4 + 2 * i])]);
console.log(String(bestCover(shifts, T, D)));
