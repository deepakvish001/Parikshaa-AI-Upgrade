const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the longer of a and b. If they have the same length,
// return the one that comes first in dictionary order.
function longerWord(a, b) {
  // TODO: your code here
  return "";
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) out.push(longerWord(data[1 + 2 * k], data[2 + 2 * k]));
process.stdout.write(out.join("\n") + "\n");
