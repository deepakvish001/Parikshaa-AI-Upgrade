const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(BigInt);

// x and the periods are BigInt. Return the second as a BigInt, or -1n.
function flipSecond(x, periods) {
  const LIMIT = 8000000000000000000n;
  const weight = new Map();
  for (const p of periods) {
    const extra = [[p, 1n]];
    for (const [value, w] of weight) {
      let a = value;
      let b = p;
      while (b !== 0n) [a, b] = [b, a % b];
      const both = (value / a) * p;
      if (both <= LIMIT) extra.push([both, -2n * w]);
    }
    for (const [value, w] of extra) weight.set(value, (weight.get(value) || 0n) + w);
  }
  const terms = [...weight].filter((term) => term[1] !== 0n);
  const changes = (t) => {
    let sum = 0n;
    for (const [value, w] of terms) sum += w * (t / value);
    return sum;
  };
  if (changes(LIMIT) < x) return -1n;
  let low = 0n;
  let high = LIMIT;
  while (high - low > 1n) {
    const mid = (low + high) >> 1n;
    if (changes(mid) >= x) high = mid;
    else low = mid;
  }
  return high;
}

console.log(String(flipSecond(data[1], data.slice(2))));
