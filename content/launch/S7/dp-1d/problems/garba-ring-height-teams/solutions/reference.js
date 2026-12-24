const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function leastUneven(h, k) {
  const n = h.length;
  const big = 1e12;
  let answer = big;
  const line = new Array(n);
  const cost = new Array(n + 1);
  for (let shift = 0; shift < Math.min(k, n); shift++) {
    for (let i = 0; i < n; i++) line[i] = h[(i - shift + n) % n];
    cost.fill(big);
    cost[0] = 0;
    for (let i = 2; i <= n; i++) {
      let high = line[i - 1], low = line[i - 1];
      for (let j = i - 2; j >= 0 && j >= i - k; j--) {
        if (line[j] > high) high = line[j];
        if (line[j] < low) low = line[j];
        if (cost[j] + high - low < cost[i]) cost[i] = cost[j] + high - low;
      }
    }
    answer = Math.min(answer, cost[n]);
  }
  return answer >= big ? -1 : answer;
}

console.log(leastUneven(data.slice(2), data[1]));
