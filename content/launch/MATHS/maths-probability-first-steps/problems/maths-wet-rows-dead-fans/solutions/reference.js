const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [p, q]: the probability that a random bench is good.
function goodBench(R, C, wet, dead) {
  const a = new Set(wet).size;
  const b = new Set(dead).size;
  const good = (R - a) * (C - b);
  const total = R * C;
  let x = good, y = total;
  while (y !== 0) [x, y] = [y, x % y];
  return [good / x, total / x];
}

const [R, C, m, k] = data;
console.log(goodBench(R, C, data.slice(4, 4 + m), data.slice(4 + m)).join(" "));
