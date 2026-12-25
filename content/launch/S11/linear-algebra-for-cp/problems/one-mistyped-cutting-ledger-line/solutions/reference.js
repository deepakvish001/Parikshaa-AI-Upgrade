const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// ledger[i] has n counts and the total. Return the suspect line numbers.
function suspectLines(n, p, ledger) {
  const m = ledger.length;
  const width = n + 1 + m;
  const rows = ledger.map((line, i) => {
    const row = new Int32Array(width);
    row.set(line);
    row[n + 1 + i] = 1;
    return row;
  });
  let rank = 0;
  for (let col = 0; col < n; col++) {
    let pivot = rank;
    while (pivot < m && rows[pivot][col] === 0) pivot++;
    if (pivot === m) continue;
    [rows[rank], rows[pivot]] = [rows[pivot], rows[rank]];
    const top = rows[rank];
    let inv = 1;
    for (let b = top[col], e = p - 2; e > 0; e >>= 1, b = (b * b) % p) if (e & 1) inv = (inv * b) % p;
    for (let r = rank + 1; r < m; r++) {
      const row = rows[r];
      const f = (row[col] * inv) % p;
      if (f === 0) continue;
      const g = p - f;
      for (let j = col; j < width; j++) row[j] = (row[j] + g * top[j]) % p;
    }
    rank++;
  }
  const zero = rows.slice(rank);
  const bad = zero.find((row) => row[n] !== 0);
  const out = [];
  for (let i = 0; i < m; i++) {
    const c = n + 1 + i;
    if (!bad || (bad[c] !== 0 && zero.every((row) => (row[n] * bad[c]) % p === (bad[n] * row[c]) % p))) out.push(i + 1);
  }
  return out;
}

const [m, n, p] = data;
const ledger = [];
for (let i = 0; i < m; i++) ledger.push(data.slice(3 + i * (n + 1), 3 + (i + 1) * (n + 1)));
const answer = suspectLines(n, p, ledger);
console.log([answer.length, ...answer].join(" "));
