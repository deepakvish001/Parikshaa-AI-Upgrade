const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print, 1 per test.
function solve(data) {
  // TODO: data is t, then for each test n, x and n prices: any i < j with a_i + a_j = x, or -1
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
