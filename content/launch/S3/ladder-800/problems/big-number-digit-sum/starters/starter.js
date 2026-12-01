const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print.
function solve(data) {
  // TODO: data is t, then for each board the number (a string) and k: 1 line per board
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
