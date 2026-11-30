const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return true if a and b use the same letters, each the same number of times, in any order.
function isAnagram(a, b) {
  // TODO: your code here
  return false;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  out.push(isAnagram(data[1 + 2 * k], data[2 + 2 * k]) ? "YES" : "NO");
}
process.stdout.write(out.join("\n") + "\n");
