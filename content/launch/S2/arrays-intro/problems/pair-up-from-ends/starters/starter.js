const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Push the first with the last, the second with the second-last, and so on, one pair per line, into out.
// If the number of students is odd, push the middle one alone as the last line.
function printPairs(a, out) {
  // TODO: your code here
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
const out = [];
printPairs(a, out);
process.stdout.write(out.join("\n") + "\n");
