const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function sumSquares(x) {
  const M = 1000000007n;
  const n = x.length;
  let used = 0;
  const always = new Array(30).fill((1 << 30) - 1);
  const without = new Array(30).fill(0);
  for (const v of x) {
    used |= v;
    for (let b = 0; b < 30; b++) {
      if ((v >> b) & 1) always[b] &= v;
      else without[b] |= v;
    }
  }
  const power = (e) => {
    let r = 1n;
    for (let i = 0; i < e; i++) r = (r * 2n) % M;
    return r;
  };
  const half = power(n - 1);
  const quarter = n >= 2 ? power(n - 2) : 0n;
  let total = 0n;
  for (let b = 0; b < 30; b++)
    for (let c = 0; c < 30; c++) {
      if (!((used >> b) & 1) || !((used >> c) & 1)) continue;
      const twins = (always[b] >> c) & 1 && !((without[b] >> c) & 1);
      total = (total + (1n << BigInt(b + c)) * (twins ? half : quarter)) % M;
    }
  return Number(total);
}

console.log(sumSquares(data.slice(1)));
