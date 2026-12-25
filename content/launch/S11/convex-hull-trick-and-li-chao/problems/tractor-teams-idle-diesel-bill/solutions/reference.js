const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the smallest total cost as a BigInt. fee is a BigInt, power an array of numbers.
function teamCost(n, k, fee, power) {
  const a = [...power].sort((x, y) => x - y).map((v) => BigInt(v));
  const dp = new Array(n + 1).fill(0n);
  const slope = [];
  const base = [];
  let head = 0;
  for (let i = k; i <= n; i++) {
    const j = i - k;
    if (j === 0 || j >= k) {
      const m = -2n * a[j];
      const c = dp[j] + a[j] * a[j];
      let use = true;
      if (slope.length > head && slope[slope.length - 1] === m) {
        if (base[base.length - 1] <= c) use = false;
        else {
          slope.pop();
          base.pop();
        }
      }
      if (use) {
        while (slope.length - head >= 2) {
          const s = slope.length;
          if ((c - base[s - 2]) * (slope[s - 2] - slope[s - 1]) > (base[s - 1] - base[s - 2]) * (slope[s - 2] - m)) break;
          slope.pop();
          base.pop();
        }
        slope.push(m);
        base.push(c);
      }
    }
    const x = a[i - 1];
    while (slope.length - head >= 2 && slope[head + 1] * x + base[head + 1] <= slope[head] * x + base[head]) head++;
    dp[i] = fee + x * x + slope[head] * x + base[head];
  }
  return dp[n];
}

const n = Number(data[0]);
const power = data.slice(3).map(Number);
console.log(teamCost(n, Number(data[1]), BigInt(data[2]), power).toString());
