const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// d[i], c[i]: minutes and cut-off of lot i+1. Return the earliest finish of all lots, or -1.
function finishBoth(d, c) {
  const lots = c.map((cut, i) => [cut, d[i]]).sort((a, b) => a[0] - b[0]);
  const sum = d.reduce((a, b) => a + b, 0);
  const can = new Uint8Array(sum + 1);
  can[0] = 1;
  let total = 0;
  for (const [cut, need] of lots) {
    total += need;
    for (let x = total; x >= 0; x--) {
      const first = x >= need && x <= cut && can[x - need] === 1;
      const second = total - x <= cut && can[x] === 1;
      can[x] = first || second ? 1 : 0;
    }
  }
  for (let big = Math.ceil(total / 2); big <= total; big++)
    if (can[big] || can[total - big]) return big;
  return -1;
}

const n = data[0];
console.log(finishBoth(data.slice(1, n + 1), data.slice(n + 1)));
