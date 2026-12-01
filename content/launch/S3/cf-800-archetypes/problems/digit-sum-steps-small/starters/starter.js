const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print.
function solve(data) {
  // TODO: data is t, then t values of s: 1 line per s with the smallest code or -1
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
