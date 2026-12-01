const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print.
function solve(data) {
  // TODO: data is s, b, then for each batch k and k levels: the total distance, then the stops on 1 line
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
