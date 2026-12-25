const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// log is a string, gaps is a list of g. Return one count for each g.
function countHabits(log, gaps) {
  const n = log.length;
  const order = new Int32Array(n);
  const rnk = new Int32Array(n);
  for (let i = 0; i < n; i++) rnk[i] = log.charCodeAt(i);
  const keys = new Float64Array(n);
  const packed = new Float64Array(n);
  for (let width = 1; ; width *= 2) {
    for (let i = 0; i < n; i++) {
      keys[i] = rnk[i] * 100000 + (i + width < n ? rnk[i + width] + 1 : 0);
      packed[i] = keys[i] * 65536 + i;
    }
    packed.sort();
    let groups = 0;
    for (let p = 0; p < n; p++) {
      order[p] = packed[p] % 65536;
      if (p > 0 && keys[order[p]] !== keys[order[p - 1]]) groups++;
      rnk[order[p]] = groups;
    }
    if (groups === n - 1) break;
  }
  const common = new Int32Array(n + 1);
  for (let i = 0, same = 0; i < n; i++) {
    if (rnk[i] === 0) {
      same = 0;
      continue;
    }
    const j = order[rnk[i] - 1];
    while (i + same < n && j + same < n && log[i + same] === log[j + same]) same++;
    common[rnk[i]] = same;
    if (same > 0) same--;
  }
  const ramp = new Array(n + 1).fill(0);
  const total = new Array(n + 1).fill(0);
  const stack = [[0, n, -1]];
  for (let p = 1; p <= n; p++) {
    const here = common[p];
    let low = order[p - 1];
    let high = low;
    while (stack[stack.length - 1][0] > here) {
      const [depth, a, b] = stack.pop();
      low = Math.min(low, a);
      high = Math.max(high, b);
      const above = Math.max(here, stack[stack.length - 1][0]);
      const spread = high - low;
      if (spread > above) {
        ramp[spread - above]++;
        if (spread > depth) ramp[spread - depth]--;
      }
    }
    const top = stack[stack.length - 1];
    if (top[0] === here) {
      top[1] = Math.min(top[1], low);
      top[2] = Math.max(top[2], high);
    } else stack.push([here, low, high]);
  }
  let bigger = 0;
  for (let g = n - 1; g >= 0; g--) {
    bigger += ramp[g + 1];
    total[g] = total[g + 1] + bigger;
  }
  return gaps.map((g) => total[g]);
}

const log = data[2];
const gaps = data.slice(3).map(Number);
console.log(countHabits(log, gaps).join("\n"));
