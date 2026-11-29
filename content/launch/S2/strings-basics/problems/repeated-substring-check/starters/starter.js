const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);

// Return the smallest p such that p divides s.length and s is its first p characters
// written again and again (for example "abab" -> 2, "abc" -> 3).
function smallestBlock(s) {
  // TODO: your code here
  return 0;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) out.push(String(smallestBlock(data[1 + k])));
process.stdout.write(out.join("\n") + "\n");
