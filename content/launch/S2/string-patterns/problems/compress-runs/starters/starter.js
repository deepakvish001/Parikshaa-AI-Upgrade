const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the run-length form of s: every run of equal letters becomes the letter and then
// the length of the run, like ddddffs -> d4f2s1. A length can have several digits.
function compress(s) {
  // TODO: your code here
  return "";
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) out.push(compress(data[1 + k]));
process.stdout.write(out.join("\n") + "\n");
