const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. k passes 2^53: reduce it with BigInt before using a Number.
function solve(data) {
  // TODO: return 1 line per command 3
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
