const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print, 1 per test.
function solve(data) {
  // TODO: data is t, then for each test n and the code s: the smallest code after at most 1 swap
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
