const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the number of allowed ways modulo 10^9 + 7.
function countSplits(a) {
  const mod = 1000000007;
  const n = a.length;
  const at = new Int32Array(n);
  const own = new Array(n);
  const equal = new Array(n);
  const prefix = [0, 1];
  let size = 0;
  let ways = 1;
  let held = 0;
  for (let r = 0; r < n; r++) {
    const value = a[r];
    while (size > 0 && a[at[size - 1]] < value) {
      size--;
      held = (held - own[size] + mod) % mod;
    }
    let same = ways;
    if (size > 0 && a[at[size - 1]] === value) same = (same + equal[size - 1]) % mod;
    at[size] = r;
    own[size] = ways;
    equal[size] = same;
    size++;
    held = (held + ways) % mod;
    let low = 0;
    let high = size - 1;
    while (low < high) {
      const mid = (low + high) >> 1;
      if (a[at[mid]] > value) low = mid + 1;
      else high = mid;
    }
    const after = low > 0 ? at[low - 1] + 1 : 0;
    ways = (held + prefix[r + 1] - prefix[after] - same + 2 * mod) % mod;
    prefix.push((prefix[r + 1] + ways) % mod);
  }
  return ways;
}

console.log(String(countSplits(data.slice(1))));
