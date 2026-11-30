const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
let pos = 0;

// The bigger of two numbers. On a tie both are the same, so either is right.
function maxOfTwo(x, y) {
  if (x > y) return x;
  return y;
}

// The smaller of two numbers.
function minOfTwo(x, y) {
  if (x < y) return x;
  return y;
}

// One test case: one hill station. Read n, then the n readings one by one.
function solve(out) {
  const n = Number(data[pos++]);
  const first = Number(data[pos++]);
  let hi = first;
  let lo = first;
  for (let i = 1; i < n; i++) {
    const x = Number(data[pos++]);
    hi = maxOfTwo(hi, x);
    lo = minOfTwo(lo, x);
  }
  out.push(String(hi - lo));
}

const t = Number(data[pos++]);
const out = [];
for (let k = 0; k < t; k++) {
  solve(out);
}
process.stdout.write(out.join("\n") + "\n");
