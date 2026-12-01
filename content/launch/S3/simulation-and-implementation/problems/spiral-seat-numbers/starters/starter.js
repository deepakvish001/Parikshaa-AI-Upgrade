const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print.
function solve(data) {
  // TODO: data is n, m, q, then the questions "P r c" or "S k": 1 line per
  // question, the seat number or "row col"
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
