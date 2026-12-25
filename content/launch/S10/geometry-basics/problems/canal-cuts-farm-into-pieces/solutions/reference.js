const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Corner i is at (x[i], y[i]). Return the number of pieces.
function countPieces(x, y) {
  const n = x.length;
  let first = 0;
  while (y[first] === 0) first++;
  const found = [];
  let last = first, run = null;
  for (let step = 1; step <= n; step++) {
    const i = (first + step) % n;
    if (y[i] === 0) {
      run = run === null ? x[i] : Math.min(run, x[i]);
      continue;
    }
    const swaps = (y[i] > 0) !== (y[last] > 0);
    if (run !== null) {
      found.push([run, 1, swaps]);
      run = null;
    } else if (swaps) {
      let top = x[last] * y[i] - y[last] * x[i], bottom = y[i] - y[last];
      if (bottom < 0) {
        top = -top;
        bottom = -bottom;
      }
      found.push([top, bottom, true]);
    }
    last = i;
  }
  found.sort((a, b) => {
    const rough = a[0] / a[1] - b[0] / b[1];
    if (Math.abs(rough) > 1e-6) return rough;
    const exact = BigInt(a[0]) * BigInt(b[1]) - BigInt(b[0]) * BigInt(a[1]);
    return exact > 0n ? 1 : exact < 0n ? -1 : 0;
  });
  let pieces = 1, inside = false;
  for (const [, , swaps] of found) {
    if (inside) pieces++;
    if (swaps) inside = !inside;
  }
  return pieces;
}

const x = [], y = [];
for (let i = 0; i < data[0]; i++) {
  x.push(data[1 + 2 * i]);
  y.push(data[2 + 2 * i]);
}
console.log(countPieces(x, y));
