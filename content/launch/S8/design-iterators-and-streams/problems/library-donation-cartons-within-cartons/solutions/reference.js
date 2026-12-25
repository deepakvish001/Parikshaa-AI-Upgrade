const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// rows[j] is the row of carton j; rows[0] is not used.
class CartonReader {
  constructor(rows) { this.rows = rows; this.stack = [[1, 0]]; }
  hasNext() {
    const stack = this.stack;
    while (stack.length) {
      const frame = stack[stack.length - 1];
      const row = this.rows[frame[0]];
      if (frame[1] === row.length) stack.pop();
      else if (row[frame[1]] < 0) stack.push([-row[frame[1]++], 0]);
      else return true;
    }
    return false;
  }
  next() {
    if (!this.hasNext()) return -1;
    const frame = this.stack[this.stack.length - 1];
    return this.rows[frame[0]][frame[1]++];
  }
  skip() {
    if (!this.hasNext()) return 0;
    this.stack.pop();
    return 1;
  }
}

let p = 0;
const num = () => Number(data[p++]);
const m = num();
const q = num();
const rows = [[]];
for (let i = 1; i <= m; i++) {
  const t = num();
  const row = [];
  for (let j = 0; j < t; j++) row.push(num());
  rows.push(row);
}
const reader = new CartonReader(rows);
const out = [];
for (let i = 0; i < q; i++) {
  const op = data[p++];
  if (op === "next") out.push(reader.next());
  else if (op === "skip") out.push(reader.skip());
  else out.push(reader.hasNext() ? 1 : 0);
}
console.log(out.join("\n"));
