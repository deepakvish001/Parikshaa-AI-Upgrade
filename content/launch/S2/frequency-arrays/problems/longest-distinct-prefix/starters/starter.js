const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the length of the longest prefix of a (starting at a[0]) with no repeated value.
function longestDistinctPrefix(a) {
  // TODO: your code here
  return 0;
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
process.stdout.write(longestDistinctPrefix(a) + "\n");
