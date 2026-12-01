const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. Products above 2^53 need BigInt in JavaScript.
function solve(data) {
  // TODO: return the tanker numbers in ladder order
  return [];
}

process.stdout.write(solve(data).join(" ") + "\n");
