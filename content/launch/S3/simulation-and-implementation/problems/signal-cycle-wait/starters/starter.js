const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print.
function solve(data) {
  // TODO: data is g, y, r, q, then the q arrival times: 1 line per car with its wait
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
