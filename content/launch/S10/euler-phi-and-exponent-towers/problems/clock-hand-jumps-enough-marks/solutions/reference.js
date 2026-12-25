const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return, for each value in need, how many jumps light at least that many marks.
function countJumps(n, need) {
  let pairs = [[1, 1]];
  let rest = n;
  for (let p = 2; p * p <= rest; p++) {
    if (rest % p !== 0) continue;
    const grown = pairs.slice();
    let power = 1;
    while (rest % p === 0) {
      rest /= p;
      const step = power * p - power;
      power *= p;
      for (const [d, f] of pairs) grown.push([d * power, f * step]);
    }
    pairs = grown;
  }
  if (rest > 1) pairs = pairs.concat(pairs.map(([d, f]) => [d * rest, f * (rest - 1)]));
  pairs.sort((x, y) => x[0] - y[0]);
  const tail = new Array(pairs.length + 1).fill(0);
  for (let i = pairs.length - 1; i >= 0; i--) tail[i] = tail[i + 1] + pairs[i][1];
  return need.map((value) => {
    let lo = 0, hi = pairs.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (pairs[mid][0] < value) lo = mid + 1;
      else hi = mid;
    }
    return tail[lo];
  });
}

console.log(countJumps(data[0], data.slice(2, 2 + data[1])).join(" "));
