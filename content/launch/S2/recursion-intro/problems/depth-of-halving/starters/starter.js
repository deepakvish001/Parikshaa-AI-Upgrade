const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

let deepest = 0; // set this to the frame number of the deepest call (the first call is frame 1)

// Return f(n): f(1) = 0, f(n) = 1 + f(n / 2) for even n, 1 + f(n - 1) for odd n > 1.
// n is a BigInt (10^18 does not fit exactly in a Number). level is the number of this frame.
function steps(n, level) {
  // TODO: your code here
  return 0;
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
