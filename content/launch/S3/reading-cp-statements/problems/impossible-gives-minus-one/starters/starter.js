const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print, 1 per test.
function solve(data) {
  // TODO: data is t, then x and k for each test: the fewest coins of 2 and k that make exactly x, or -1
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
