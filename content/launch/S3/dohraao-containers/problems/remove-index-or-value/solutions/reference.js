// A plain array keeps the order and the repeats. splice(i, 1) removes 1 element at index i;
// indexOf(x) is the index of the FIRST copy of x, or -1. Values are small, so numbers are exact.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const q = Number(data[1]);
const a = data.slice(2, 2 + n).map(Number);
let pos = 2 + n;
for (let k = 0; k < q; k++) {
  const op = data[pos];
  const x = Number(data[pos + 1]);
  pos += 2;
  if (op === "drop-at") {
    a.splice(x - 1, 1);
  } else {
    const i = a.indexOf(x);
    if (i >= 0) a.splice(i, 1);
  }
}
process.stdout.write((a.length ? a.join(" ") : "EMPTY") + "\n");
