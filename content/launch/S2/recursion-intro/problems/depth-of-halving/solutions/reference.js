const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

let deepest = 0; // the frame number of the deepest call, set by the base case

// n is a BigInt: values up to 10^18 do not fit exactly in a Number (only up to 2^53).
// level is the number of this frame on the stack: the first call is frame 1.
function steps(n, level) {
  // Base case: n is 1, no steps left. This is always the deepest frame of the chain.
  if (n === 1n) {
    deepest = level;
    return 0;
  }
  // Leap of faith: the call on the next number returns its own steps. This step adds 1.
  if (n % 2n === 0n) return 1 + steps(n / 2n, level + 1);
  return 1 + steps(n - 1n, level + 1);
}

const t = Number(data[0]);
const out = [];
for (let q = 0; q < t; q++) {
  const n = BigInt(data[1 + q]);
  deepest = 0;
  const f = steps(n, 1);
  out.push(f + " " + deepest);
}
process.stdout.write(out.join("\n") + "\n");
