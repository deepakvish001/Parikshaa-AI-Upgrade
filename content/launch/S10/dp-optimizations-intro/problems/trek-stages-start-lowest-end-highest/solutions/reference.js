const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// h[i] is the height of point i. Return the number of good cuts modulo 1000000007.
function countPlans(n, h) {
  const MOD = 1000000007;
  const ways = new Int32Array(n + 1);
  const starts = new Int32Array(n);
  const sums = new Int32Array(n + 1);
  const higher = new Int32Array(n);
  let size = 0, tall = 0;
  ways[0] = 1;
  for (let i = 0; i < n; i++) {
    while (size > 0 && h[starts[size - 1]] > h[i]) size--;
    starts[size++] = i;
    sums[size] = (sums[size - 1] + ways[i]) % MOD;
    while (tall > 0 && h[higher[tall - 1]] <= h[i]) tall--;
    const wall = tall === 0 ? -1 : higher[tall - 1];
    let low = 0, high = size;
    while (low < high) {
      const mid = (low + high) >> 1;
      if (starts[mid] > wall) high = mid;
      else low = mid + 1;
    }
    ways[i + 1] = (sums[size] - sums[low] + MOD) % MOD;
    higher[tall++] = i;
  }
  return ways[n];
}

console.log(String(countPlans(data[0], data.slice(1))));
