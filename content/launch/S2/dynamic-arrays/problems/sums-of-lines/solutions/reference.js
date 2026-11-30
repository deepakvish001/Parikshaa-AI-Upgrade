const lines = require("fs").readFileSync(0, "utf8").split("\n");

// A NEW array with the numbers written on one line. An empty line gives an empty array.
function parseLine(line) {
  const nums = [];
  for (const word of line.split(" ")) {
    if (word.trim().length > 0) nums.push(BigInt(word.trim()));
  }
  return nums;
}

// The sum of a list. BigInt, because 10^4 numbers of 10^9 pass 2^53.
function sumOf(nums) {
  let total = 0n;
  for (const x of nums) total += x;
  return total;
}

// The line number (counted from 1) of the largest sum. Strict > keeps the first one on a tie.
function bestLine(sums) {
  let best = 0;
  for (let k = 1; k < sums.length; k++) {
    if (sums[k] > sums[best]) best = k;
  }
  return best + 1;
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
