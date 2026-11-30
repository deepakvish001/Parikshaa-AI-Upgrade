const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x !== "");

// s is pairs of a small letter and a number (1 to 10^9), like "r3g2b1".
// Return the k-th letter (k starts from 1) of the long word that s stands for,
// without writing that word out.
function kthChar(s, k) {
  // TODO: your code here
  return "?";
}

const t = Number(data[0]);
const out = [];
for (let q = 0; q < t; q++) out.push(kthChar(data[1 + 2 * q], Number(data[2 + 2 * q])));
process.stdout.write(out.join("\n") + "\n");
