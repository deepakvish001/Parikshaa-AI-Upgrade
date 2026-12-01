const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print.
function solve(data) {
  // TODO: data is the 7 plan values, q, then l and r per question: 1 line with the steps per question
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
