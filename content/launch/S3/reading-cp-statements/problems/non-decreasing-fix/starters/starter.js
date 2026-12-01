const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print.
function solve(data) {
  // TODO: data is t, then for each row n and n heights: 1 line with the 2 totals per row
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
