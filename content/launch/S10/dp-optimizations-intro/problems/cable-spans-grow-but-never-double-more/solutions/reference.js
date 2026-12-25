const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Pole i stands at x[i] (increasing) and earns v[i]. Return the best total of a route from pole 0.
function bestRoute(n, x, v) {
  const dp = [];
  for (let i = 0; i < n; i++) dp.push(new Float64Array(n).fill(-Infinity));
  const q = new Int32Array(n);
  let answer = v[0];
  for (let k = 1; k < n; k++) {
    dp[0][k] = v[0] + v[k];
    answer = Math.max(answer, dp[0][k]);
  }
  for (let i = 1; i < n; i++) {
    let head = 0, tail = 0, j = i - 1;
    for (let k = i + 1; k < n; k++) {
      const d = x[k] - x[i];
      while (j >= 0 && x[i] - x[j] <= d) {
        while (tail > head && dp[q[tail - 1]][i] <= dp[j][i]) tail--;
        q[tail++] = j--;
      }
      while (tail > head && 2 * (x[i] - x[q[head]]) < d) head++;
      if (tail > head && dp[q[head]][i] > -Infinity) {
        dp[i][k] = dp[q[head]][i] + v[k];
        answer = Math.max(answer, dp[i][k]);
      }
    }
  }
  return answer;
}

const n = data[0];
console.log(String(bestRoute(n, data.slice(1, n + 1), data.slice(n + 1))));
