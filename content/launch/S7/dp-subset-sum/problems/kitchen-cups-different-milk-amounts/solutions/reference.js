const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the number of different non-zero totals.
function countAmounts(n, c) {
  const total = c.reduce((a, b) => a + b, 0);
  const can = new Uint8Array(total + 1);
  can[0] = 1;
  let top = 0;
  for (const x of c) {
    for (let s = top; s >= 0; s--) {
      if (can[s]) can[s + x] = 1;
    }
    top += x;
  }
  let found = 0;
  for (let s = 1; s <= total; s++) found += can[s];
  return found;
}

console.log(countAmounts(data[0], data.slice(1)));
