const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the largest prime that divides n (n >= 2).
// Tip: divide out each factor while i * i <= n, then look at what is left.
function largestPrimeFactor(n) {
  // TODO: your code here
  return 0;
}

const t = Number(data[0]);
const out = [];
for (let k = 1; k <= t; k++) {
  out.push(String(largestPrimeFactor(Number(data[k]))));
}
process.stdout.write(out.join("\n") + "\n");
