const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The values of a are the numbers 1..n, except that one number appears twice
// and one number is missing. Return the repeated one and the missing one.
function repeatedAndMissing(a) {
  // TODO: your code here
  return { repeated: 0, missing: 0 };
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
const r = repeatedAndMissing(a);
process.stdout.write(r.repeated + " " + r.missing + "\n");
