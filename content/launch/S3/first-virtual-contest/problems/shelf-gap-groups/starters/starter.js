const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print.
function solve(data) {
  // TODO: data is t, then for each shop n, d and n heights: 1 line with the fewest shelves per shop
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
