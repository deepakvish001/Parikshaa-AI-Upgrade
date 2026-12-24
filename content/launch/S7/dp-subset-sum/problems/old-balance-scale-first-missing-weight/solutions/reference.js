const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the smallest g >= 1 that cannot be weighed.
function firstMissing(n, w) {
  const total = w.reduce((a, b) => a + b, 0);
  let can = new Uint8Array(total + 2);
  can[0] = 1;
  let top = 0;
  for (const x of w) {
    const fresh = can.slice();
    for (let d = 0; d <= top; d++) {
      if (can[d]) {
        fresh[d + x] = 1;
        fresh[Math.abs(d - x)] = 1;
      }
    }
    top += x;
    can = fresh;
  }
  let g = 1;
  while (can[g]) g++;
  return g;
}

console.log(firstMissing(data[0], data.slice(1)));
