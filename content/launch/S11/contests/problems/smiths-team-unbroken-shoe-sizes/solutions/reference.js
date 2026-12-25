const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// boss[i] and size[i] for smiths i = 1..n (boss[1] is 0). Return the n answers.
function longestRuns(n, boss, size) {
  const runs = [null];
  const best = new Int32Array(n + 1).fill(1);
  const answer = new Array(n);
  for (let i = 1; i <= n; i++) runs.push(new Map([[size[i], 1]]));
  for (let i = n; i >= 1; i--) {
    answer[i - 1] = best[i];
    const p = boss[i];
    if (p === 0) continue;
    let small = runs[i];
    let big = runs[p];
    if (small.size > big.size) [small, big] = [big, small];
    runs[p] = big;
    runs[i] = null;
    let top = Math.max(best[p], best[i]);
    for (const x of small.keys()) {
      if (big.has(x)) continue;
      const left = big.get(x - 1) || 0;
      const right = big.get(x + 1) || 0;
      const length = left + right + 1;
      big.set(x, length);
      big.set(x - left, length);
      big.set(x + right, length);
      if (length > top) top = length;
    }
    best[p] = top;
  }
  return answer;
}

const n = data[0];
const boss = [0, 0, ...data.slice(1, n)];
const size = [0, ...data.slice(n)];
console.log(longestRuns(n, boss, size).join(" "));
