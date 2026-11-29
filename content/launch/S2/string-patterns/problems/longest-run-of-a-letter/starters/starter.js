const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x !== "");

// Return the letter of the longest run of one letter in w, a space, and the run's length,
// like "f 2". If two runs are equally long, use the one that comes first.
function longestRun(w) {
  // TODO: your code here
  return "";
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) out.push(longestRun(data[1 + k]));
process.stdout.write(out.join("\n") + "\n");
