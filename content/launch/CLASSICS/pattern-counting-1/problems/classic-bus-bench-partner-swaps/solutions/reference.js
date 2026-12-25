const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function fewestSwaps(seat) {
  const row = seat.slice();
  const where = new Int32Array(row.length + 1);
  row.forEach((child, i) => (where[child] = i));
  let swaps = 0;
  for (let i = 0; i < row.length; i += 2) {
    const first = row[i];
    const partner = first % 2 === 1 ? first + 1 : first - 1;
    if (row[i + 1] !== partner) {
      const other = row[i + 1];
      const j = where[partner];
      row[i + 1] = partner;
      row[j] = other;
      where[partner] = i + 1;
      where[other] = j;
      swaps++;
    }
  }
  return swaps;
}

console.log(fewestSwaps(data.slice(1)));
