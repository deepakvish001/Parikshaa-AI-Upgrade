function countBindings(n, t) {
  const MOD = 1000000007;
  const starts = new Int32Array(n + 1), taller = new Int32Array(n + 1);
  const running = new Array(n + 2).fill(0), ways = new Array(n + 1).fill(0);
  let size = 0, high = 0;
  ways[0] = 1;
  for (let i = 1; i <= n; i++) {
    const x = t[i - 1];
    while (size > 0 && t[starts[size - 1] - 1] > x) size--;
    while (high > 0 && t[taller[high - 1] - 1] <= x) high--;
    const wall = high === 0 ? 0 : taller[high - 1];
    let lo = 0, hi = size;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (starts[mid] <= wall) lo = mid + 1;
      else hi = mid;
    }
    ways[i] = (running[size] - running[lo] + MOD) % MOD;
    starts[size] = i;
    running[size + 1] = (running[size] + ways[i - 1]) % MOD;
    size++;
    taller[high++] = i;
  }
  return ways[n];
}

function main() {
  const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
  console.log(String(countBindings(data[0], data.slice(1))));
}

main();
