const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the biggest value in a, and how many times it appears.
function maxAndItsCount(a) {
  // TODO: your code here
  return { value: 0, count: 0 };
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
const r = maxAndItsCount(a);
process.stdout.write(r.value + " " + r.count + "\n");
