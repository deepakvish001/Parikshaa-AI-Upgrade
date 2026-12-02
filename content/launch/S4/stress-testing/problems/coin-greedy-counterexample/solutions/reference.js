const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);
const m = data[0];
const c = data.slice(1, 1 + m);
// If "largest token first" ever fails, it already fails below c[m-2] + c[m-1].
const limit = m >= 2 ? c[m - 2] + c[m - 1] : 1;
const best = new Array(limit).fill(0);
const greedy = new Array(limit).fill(0);
let top = 0;
let answer = -1;
for (let x = 1; x < limit; x++) {
  while (top + 1 < m && c[top + 1] <= x) top++;
  greedy[x] = 1 + greedy[x - c[top]];
  let fewest = Infinity;
  for (let i = 0; i <= top; i++) fewest = Math.min(fewest, best[x - c[i]]);
  best[x] = 1 + fewest;
  if (greedy[x] > best[x]) {
    answer = x;
    break;
  }
}
process.stdout.write(answer + "\n");
