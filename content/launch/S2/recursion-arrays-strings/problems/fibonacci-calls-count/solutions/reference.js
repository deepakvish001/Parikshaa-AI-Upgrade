const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

let calls = 0;

function fib(n) {
  // Every call counts itself once, base cases included.
  calls++;
  // Base case: fib(0) = 0, fib(1) = 1.
  if (n <= 1) return n;
  // Leap of faith: both smaller calls return the right value and count their own calls.
  return fib(n - 1) + fib(n - 2);
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const n = Number(data[1 + k]);
  calls = 0;
  const value = fib(n);
  out.push(value + " " + calls);
}
process.stdout.write(out.join("\n") + "\n");
