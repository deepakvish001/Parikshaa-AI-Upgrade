const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the fine of one return: d days late, a book that costs p.
function fineOf(d, p) {
  // TODO: your code here
  return 0;
}

// Return a new array: box i holds the fine of return i. Tip: call fineOf.
function lateFines(days, price) {
  const q = days.length;
  const fines = new Array(q).fill(0);
  // TODO: your code here
  return fines;
}

const q = Number(data[0]);
const days = new Array(q), price = new Array(q);
for (let i = 0; i < q; i++) {
  days[i] = Number(data[1 + 2 * i]);
  price[i] = Number(data[2 + 2 * i]);
}
process.stdout.write(lateFines(days, price).join(" ") + "\n");
