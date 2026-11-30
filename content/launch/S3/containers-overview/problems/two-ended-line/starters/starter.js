const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. unshift is O(n): a ring buffer (head index + size) is O(1) at both ends.
function solve(data) {
  // TODO: return the lines to print (one per 'of' or 'ob')
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
