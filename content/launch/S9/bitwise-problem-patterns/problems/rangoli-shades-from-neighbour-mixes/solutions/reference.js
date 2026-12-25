const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// d[i] is the XOR of shades i and i+1 (0-indexed). Return the n shades.
function restoreRow(n, d) {
  const row = new Array(n).fill(0);
  for (let i = 1; i < n; i++) row[i] = row[i - 1] ^ d[i - 1];
  let first = 0;
  for (let bit = 0; bit < 30; bit++) {
    let ones = 0;
    for (const p of row) ones += (p >> bit) & 1;
    if (2 * ones > n) first |= 1 << bit;
  }
  return row.map((p) => p ^ first);
}

const n = data[0];
console.log(restoreRow(n, data.slice(1)).join(" "));
