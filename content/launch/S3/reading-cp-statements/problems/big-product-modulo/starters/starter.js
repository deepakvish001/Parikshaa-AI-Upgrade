const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print, 1 per test.
function solve(data) {
  // TODO: data is t, then for each test n and n values: the product and the pair sum modulo 10^9 + 7
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
