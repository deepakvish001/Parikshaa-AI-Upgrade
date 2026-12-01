const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the word that comes first in dictionary order (by character codes),
// or "EQUAL" if a and b are the same text.
function firstInOrder(a, b) {
  // TODO: your code here
  return "EQUAL";
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) out.push(firstInOrder(data[1 + 2 * k], data[2 + 2 * k]));
process.stdout.write(out.join("\n") + "\n");
