const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return how many different values are in a, and how many values appear exactly once.
function uniqueCounts(a) {
  // TODO: your code here
  return { distinct: 0, once: 0 };
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
const r = uniqueCounts(a);
process.stdout.write(r.distinct + " " + r.once + "\n");
