const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// rows[i] is the list of numbers on shelf i. Return them in reading order.
function diagonalOrder(n, rows) {
  const slants = [];
  for (let i = n - 1; i >= 0; i--) {
    for (let j = 0; j < rows[i].length; j++) {
      while (slants.length <= i + j) slants.push([]);
      slants[i + j].push(rows[i][j]);
    }
  }
  const order = [];
  for (const list of slants) for (const book of list) order.push(book);
  return order;
}

const n = data[0];
const rows = [];
let p = 1;
for (let i = 0; i < n; i++) {
  rows.push(data.slice(p + 1, p + 1 + data[p]));
  p += 1 + data[p];
}
console.log(diagonalOrder(n, rows).join(" "));
