const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

let calls = 0;

// Return fib(n) with plain recursion: fib(n - 1) + fib(n - 2).
// Add 1 to calls every time fib is called (base cases too).
// Base case: fib(0) = 0, fib(1) = 1.
function fib(n) {
  // TODO: your code here
  return 0;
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
