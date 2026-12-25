const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[i] is the value of bill i. Return the total number of carries over all pairs (below 2^53).
function bellRings(n, a) {
  let total = 0;
  let largest = 0;
  for (const v of a) if (v > largest) largest = v;
  const low = new Int32Array(n);
  for (let k = 1; largest >= 2 ** (k - 1); k++) {
    const limit = 2 ** k;
    for (let i = 0; i < n; i++) low[i] = a[i] % limit;
    low.sort();
    let left = 0, right = n - 1;
    while (left < right) {
      if (low[left] + low[right] >= limit) {
        total += right - left;
        right--;
      } else {
        left++;
      }
    }
  }
  return total;
}

console.log(bellRings(data[0], data.slice(1)));
