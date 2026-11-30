const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the fewest letters to delete in total (some from a, some from b) so that what is
// left of a and what is left of b are anagrams of each other.
function lettersToDelete(a, b) {
  // TODO: your code here
  return 0;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) out.push(String(lettersToDelete(data[1 + 2 * k], data[2 + 2 * k])));
process.stdout.write(out.join("\n") + "\n");
