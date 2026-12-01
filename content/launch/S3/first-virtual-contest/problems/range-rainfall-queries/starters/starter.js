const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print.
function solve(data) {
  // TODO: data is n, q, the n readings, then q pairs l r: 1 line "total average" per question
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
