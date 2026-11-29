const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return true if a and b are exactly the same text, else false.
function sameWord(a, b) {
  // TODO: your code here
  return false;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  out.push(sameWord(data[1 + 2 * k], data[2 + 2 * k]) ? "SAME" : "DIFFERENT");
}
process.stdout.write(out.join("\n") + "\n");
