const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print.
function solve(data) {
  // TODO: data is k, then 2^k strengths: the champion line, then 1 line per round
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
