const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return a small array [total, evens]: the sum of all values, and how many are even.
function stats(a) {
  // TODO: your code here
  return [0, 0];
}

const n = Number(data[0]);
const a = [];
for (let i = 0; i < n; i++) a.push(Number(data[1 + i]));
const [total, evens] = stats(a);
process.stdout.write(total + " " + evens + "\n");
