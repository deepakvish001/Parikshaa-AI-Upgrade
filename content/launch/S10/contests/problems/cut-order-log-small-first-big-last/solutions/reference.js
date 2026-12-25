const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the number of ways modulo 1000000007.
function shiftSplits(bill) {
  const mod = 1000000007;
  let ways = 1;
  const starts = [], high = [], sums = [0];
  for (let i = 0; i < bill.length; i++) {
    const x = bill[i];
    while (starts.length && bill[starts[starts.length - 1]] > x) {
      starts.pop();
      sums.pop();
    }
    starts.push(i);
    sums.push((sums[sums.length - 1] + ways) % mod);
    while (high.length && bill[high[high.length - 1]] <= x) high.pop();
    const wall = high.length ? high[high.length - 1] : -1;
    high.push(i);
    let low = 0, top = starts.length;
    while (low < top) {
      const mid = (low + top) >> 1;
      if (starts[mid] > wall) top = mid;
      else low = mid + 1;
    }
    ways = (sums[sums.length - 1] - sums[low] + mod) % mod;
  }
  return ways;
}

console.log(shiftSplits(data.slice(1)));
