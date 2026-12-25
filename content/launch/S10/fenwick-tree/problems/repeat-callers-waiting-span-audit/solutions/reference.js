const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// log: the n house numbers. asks[k] = [l, r], positions from 1. Return the answers.
function waitingSpan(n, log, asks) {
  const byRight = Array.from({ length: n + 1 }, () => []);
  asks.forEach(([l, r], k) => byRight[r].push([l, k]));
  const tree = new Array(n + 1).fill(0);
  const answer = new Array(asks.length).fill(0);
  const seen = new Int32Array(100001);
  let total = 0;
  for (let i = 1; i <= n; i++) {
    const house = log[i - 1];
    const p = seen[house];
    if (p) {
      const gap = i - p;
      total += gap;
      for (let j = p; j <= n; j += j & -j) tree[j] += gap;
    }
    seen[house] = i;
    for (const [l, k] of byRight[i]) {
      let before = 0;
      for (let j = l - 1; j; j &= j - 1) before += tree[j];
      answer[k] = total - before;
    }
  }
  return answer;
}

const n = data[0], q = data[1];
const asks = [];
for (let k = 0; k < q; k++) asks.push([data[2 + n + 2 * k], data[3 + n + 2 * k]]);
console.log(waitingSpan(n, data.slice(2, 2 + n), asks).join(" "));
