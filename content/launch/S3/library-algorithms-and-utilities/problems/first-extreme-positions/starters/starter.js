const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. Return 1 line per question: the first lowest day and the last highest day.
function solve(data) {
  // TODO: data is n, q, then the n profits, then 2 numbers l and r per question
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
