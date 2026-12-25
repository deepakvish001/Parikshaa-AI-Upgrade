const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the number of valid ways modulo 1000000007.
function countCuts(s) {
  const mod = 1000000007;
  let ways = 1;
  const starts = [], faster = [], sums = [0];
  for (let i = 0; i < s.length; i++) {
    while (faster.length && s[faster[faster.length - 1]] <= s[i]) faster.pop();
    const wall = faster.length ? faster[faster.length - 1] : -1;
    faster.push(i);
    while (starts.length && s[starts[starts.length - 1]] > s[i]) {
      starts.pop();
      sums.pop();
    }
    starts.push(i);
    sums.push((sums[sums.length - 1] + ways) % mod);
    let lo = 0, hi = starts.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (starts[mid] <= wall) lo = mid + 1;
      else hi = mid;
    }
    ways = (sums[sums.length - 1] - sums[lo] + mod) % mod;
  }
  return ways;
}

console.log(countCuts(data.slice(1)));
