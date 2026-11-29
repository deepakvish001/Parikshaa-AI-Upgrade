const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((w) => w !== "");

// Return a[0] b[0] a[1] b[1] ... as long as both words have a letter at that index,
// then add the rest of the longer word. Example: zigzagMerge("riya", "aman") is "raimyaan".
function zigzagMerge(a, b) {
  // TODO: your code here
  return "";
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  out.push(zigzagMerge(data[1 + 2 * k], data[2 + 2 * k]));
}
process.stdout.write(out.join("\n") + "\n");
