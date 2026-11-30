const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const out = []; // the numbers called out, in order

function countUp(n) {
  // Base case: counting up to 0 says nothing.
  if (n === 0) return;
  // Leap of faith: countUp(n - 1) says 1 .. n - 1. We say n after it, on the way back up.
  countUp(n - 1);
  out.push(n);
}

const n = Number(data[0]);
countUp(n);
process.stdout.write(out.join(" ") + "\n");
