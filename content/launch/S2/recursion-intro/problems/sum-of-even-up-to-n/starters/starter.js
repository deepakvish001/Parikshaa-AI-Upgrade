const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return 2 + 4 + ... up to n (0 if there is no even number), using recursion.
function evenSum(n) {
  // TODO: your code here
  return 0;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  out.push(String(evenSum(Number(data[1 + k]))));
}
process.stdout.write(out.join("\n") + "\n");
