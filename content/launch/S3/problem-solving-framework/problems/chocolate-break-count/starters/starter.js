const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print.
function solve(data) {
  // TODO: data is q, then for each box k and k pairs r c: 1 line per box, the fewest and the most breaks
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
