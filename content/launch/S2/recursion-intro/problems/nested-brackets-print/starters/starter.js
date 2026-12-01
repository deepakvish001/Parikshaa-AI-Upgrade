const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return d opening brackets followed by d closing brackets, built with recursion:
// one pair "(" + ... + ")" around the answer for d - 1.
function brackets(d) {
  // TODO: your code here
  return "";
}

const t = Number(data[0]);
const out = [];
for (let q = 0; q < t; q++) {
  out.push(brackets(Number(data[1 + q])));
}
process.stdout.write(out.join("\n") + "\n");
