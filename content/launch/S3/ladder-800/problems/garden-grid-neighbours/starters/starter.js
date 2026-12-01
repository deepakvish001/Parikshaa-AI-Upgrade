const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print.
function solve(data) {
  // TODO: data is t, then for each garden n, m and n rows: 1 count per garden
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
