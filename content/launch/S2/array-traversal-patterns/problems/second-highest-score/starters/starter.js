const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the second highest DISTINCT score in a, or null if every score is equal
// (the program prints NONE for null). Use one walk with two variables.
function secondHighest(a) {
  // TODO: your code here
  return null;
}

let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let c = 0; c < t; c++) {
  const n = Number(data[pos++]);
  const a = new Array(n);
  for (let i = 0; i < n; i++) a[i] = Number(data[pos++]);
  const answer = secondHighest(a);
  out.push(answer === null ? "NONE" : String(answer));
}
process.stdout.write(out.join("\n") + "\n");
