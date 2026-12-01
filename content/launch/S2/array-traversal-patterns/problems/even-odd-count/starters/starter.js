const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return how many numbers in a are even.
function countEven(a) {
  let even = 0;
  // TODO: your code here
  return even;
}

// Return how many numbers in a are odd.
function countOdd(a) {
  let odd = 0;
  // TODO: your code here
  return odd;
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
process.stdout.write(countEven(a) + " " + countOdd(a) + "\n");
