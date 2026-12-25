const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the old pass with bits i..j replaced by plan.
function putDays(old, plan, i, j) {
  const mask = (2 ** (j - i + 1) - 1) << i;
  const kept = old & ~mask;
  return kept | (plan << i);
}

const out = [];
for (let k = 0; k < data[0]; k++) out.push(putDays(data[1 + 4 * k], data[2 + 4 * k], data[3 + 4 * k], data[4 + 4 * k]));
console.log(out.join("\n"));
