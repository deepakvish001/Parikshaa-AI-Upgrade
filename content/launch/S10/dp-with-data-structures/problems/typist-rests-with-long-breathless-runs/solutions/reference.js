function minTiredness(n, K, len, cost) {
  const prefix = new Array(n + 1).fill(0);
  const best = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) {
    if (len[i] > K) return -1;
    prefix[i + 1] = prefix[i] + len[i];
  }
  const q = new Int32Array(n + 1);
  let head = 0, tail = 1;
  for (let i = 1; i <= n; i++) {
    while (prefix[i] - prefix[q[head]] > K) head++;
    best[i] = best[q[head]] + (i < n ? cost[i - 1] : 0);
    while (tail > head && best[q[tail - 1]] >= best[i]) tail--;
    q[tail++] = i;
  }
  return best[n];
}

function main() {
  const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
  const [n, K] = data;
  console.log(String(minTiredness(n, K, data.slice(2, 2 + n), data.slice(2 + n))));
}

main();
