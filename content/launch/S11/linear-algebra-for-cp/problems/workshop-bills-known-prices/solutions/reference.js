const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// bills[k] has n quantities and the total. Return one number per bill.
function knownPrices(n, bills) {
  const P = 10007;
  const rows = new Array(n).fill(null);
  const out = [];
  let known = 0;
  for (const bill of bills) {
    const row = Int32Array.from(bill);
    for (let c = 0; c < n; c++) {
      if (rows[c] === null || row[c] === 0) continue;
      const f = P - row[c];
      const other = rows[c];
      for (let j = 0; j <= n; j++) row[j] = (row[j] + f * other[j]) % P;
    }
    let pivot = 0;
    while (pivot < n && row[pivot] === 0) pivot++;
    if (pivot === n) {
      out.push(row[n] ? -1 : known);
      continue;
    }
    let inv = 1;
    for (let b = row[pivot], e = P - 2; e > 0; e >>= 1, b = (b * b) % P) if (e & 1) inv = (inv * b) % P;
    for (let j = 0; j <= n; j++) row[j] = (row[j] * inv) % P;
    for (let c = 0; c < n; c++) {
      const other = rows[c];
      if (other === null || other[pivot] === 0) continue;
      const f = P - other[pivot];
      for (let j = 0; j <= n; j++) other[j] = (other[j] + f * row[j]) % P;
    }
    rows[pivot] = row;
    known = 0;
    for (let c = 0; c < n; c++) {
      if (rows[c] === null) continue;
      let nonzero = 0;
      for (let j = 0; j < n; j++) if (rows[c][j] !== 0) nonzero++;
      if (nonzero === 1) known++;
    }
    out.push(known);
  }
  return out;
}

const n = data[0];
const m = data[1];
const bills = [];
for (let k = 0; k < m; k++) bills.push(data.slice(2 + k * (n + 1), 2 + (k + 1) * (n + 1)));
console.log(knownPrices(n, bills).join(" "));
