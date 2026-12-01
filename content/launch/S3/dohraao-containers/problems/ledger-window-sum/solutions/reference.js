// The screen is book[head .. book.length - 1]: pay pushes at the back and moves head right when
// the screen holds more than k entries; undo pops the back. The sum is at most 2 * 10^14, far
// below 2^53, so a plain number is exact.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const q = Number(data[0]);
const k = Number(data[1]);
const book = [];
let head = 0;
let sum = 0;
const out = [];
let pos = 2;
for (let i = 0; i < q; i++) {
  const op = data[pos];
  if (op === "pay") {
    const x = Number(data[pos + 1]);
    pos += 2;
    book.push(x);
    sum += x;
    if (book.length - head > k) sum -= book[head++];
  } else if (op === "undo") {
    pos += 1;
    if (book.length > head) sum -= book.pop();
  } else {
    pos += 1;
    out.push(String(sum));
  }
}
process.stdout.write(out.join("\n") + "\n");
