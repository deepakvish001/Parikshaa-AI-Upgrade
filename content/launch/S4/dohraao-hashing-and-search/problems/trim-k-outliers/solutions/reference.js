const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const g = data[pos++], k = data[pos++];
const groups = [];
for (let t = 0; t < g; t++) groups.push([data[pos++], data[pos++]]);
groups.sort((a, b) => a[0] - b[0]);
// counts add up to at most 2 * 10^14 and readings differ by at most 2 * 10^9: both exact in a Number
const pre = new Array(g + 1).fill(0);
for (let t = 0; t < g; t++) pre[t + 1] = pre[t] + groups[t][1];
const m = pre[g] - k;
let best = Infinity;
let j = 0;
for (let i = 0; i < g; i++) {
  if (j < i) j = i;
  while (j < g && pre[j + 1] - pre[i] < m) j++;
  if (j === g) break;
  best = Math.min(best, groups[j][0] - groups[i][0]);
}
process.stdout.write(best + "\n");
