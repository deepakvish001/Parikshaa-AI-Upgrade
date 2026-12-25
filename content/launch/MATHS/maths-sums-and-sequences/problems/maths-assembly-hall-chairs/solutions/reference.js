const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a chairs in row 1, each next row d more, n rows. The total can pass 2^53: return a BigInt.
function totalChairs(a, d, n) {
  const rows = BigInt(n);
  return (rows * (2n * BigInt(a) + (rows - 1n) * BigInt(d))) / 2n;
}

const totals = [];
for (let i = 0; i < data[0]; i++) totals.push(totalChairs(data[1 + 3 * i], data[2 + 3 * i], data[3 + 3 * i]));
console.log(totals.join("\n"));
