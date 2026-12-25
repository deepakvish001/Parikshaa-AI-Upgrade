const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [length, number of plans modulo 1000000007].
function longestPlan(m, a) {
  const mod = 1000000007;
  const size = 1 << m;
  const cnt = new Int32Array(size);
  for (const x of a) cnt[x]++;
  const lengths = new Int32Array(size * m), totals = new Int32Array(size * m);
  let length = 0, ways = 0;
  const take = (at) => {
    if (lengths[at] > length) {
      length = lengths[at];
      ways = totals[at];
    } else if (lengths[at] === length) ways = (ways + totals[at]) % mod;
  };
  for (let v = 0; v < size; v++) {
    length = 0;
    ways = 0;
    if (cnt[v]) {
      for (let i = 0; i < m; i++) if ((v >> i) & 1) take((v ^ (1 << i)) * m + i);
      ways = ((length ? ways : 1) * cnt[v]) % mod;
      length++;
    }
    for (let i = 0; i < m; i++) {
      lengths[v * m + i] = length;
      totals[v * m + i] = ways;
      if ((v >> i) & 1) take((v ^ (1 << i)) * m + i);
    }
  }
  return [length, ways];
}

console.log(longestPlan(data[1], data.slice(2)).join(" "));
