const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function sumTo(n) {
  // Base case: the sum of no numbers is 0.
  if (n === 0) return 0;
  // Leap of faith: sumTo(n - 1) is 1 + 2 + ... + (n - 1). Add n to it.
  const rest = sumTo(n - 1);
  return rest + n;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const n = Number(data[1 + k]);
  out.push(String(sumTo(n)));
}
process.stdout.write(out.join("\n") + "\n");
