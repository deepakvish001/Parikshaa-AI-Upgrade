const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Total of a[i], a[i + 1], ..., a[n - 1]. Arrays are passed by reference in JS: no copy.
// Every partial total is at most 5e12 in size, far below 2^53, so a normal number stays exact.
function sumFrom(a, i) {
  // Base case: i == n means nothing is left, and an empty part adds 0.
  if (i === a.length) return 0;
  // Leap of faith: sumFrom(a, i + 1) is the total of a[i + 1 ..]. Add a[i] to it.
  const rest = sumFrom(a, i + 1);
  return a[i] + rest;
}

const n = Number(data[0]);
const a = [];
for (let k = 0; k < n; k++) a.push(Number(data[1 + k]));
process.stdout.write(String(sumFrom(a, 0)) + "\n");
