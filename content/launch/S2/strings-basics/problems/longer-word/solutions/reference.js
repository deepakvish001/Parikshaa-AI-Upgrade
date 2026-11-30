const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The longer word wins. On equal length, the one that comes first in dictionary order wins.
// JavaScript < on strings compares UTF-16 codes, the same order as C++ and Java for letters.
function longerWord(a, b) {
  if (a.length !== b.length) return a.length > b.length ? a : b;
  if (a < b) return a;
  return b;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) out.push(longerWord(data[1 + 2 * k], data[2 + 2 * k]));
process.stdout.write(out.join("\n") + "\n");
