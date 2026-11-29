const lines = require("fs").readFileSync(0, "utf8").split("\n");

// Return a NEW array with the numbers written on one line, as BigInt. An empty line gives [].
function parseLine(line) {
  const nums = [];
  // TODO: your code here
  return nums;
}

// Return the sum of the array as a BigInt (start from 0n): sums can pass 2^53.
function sumOf(nums) {
  // TODO: your code here
  return 0n;
}

// Return the line number (counted from 1) of the largest sum; the first one on a tie.
function bestLine(sums) {
  // TODO: your code here
  return 1;
}

const t = Number(lines[0]);
const sums = [];
const out = [];
for (let k = 1; k <= t; k++) {
  const line = k < lines.length ? lines[k] : "";
  const nums = parseLine(line);
  const total = sumOf(nums);
  sums.push(total);
  out.push(nums.length + " " + total.toString());
}
out.push(String(bestLine(sums)));
process.stdout.write(out.join("\n") + "\n");
