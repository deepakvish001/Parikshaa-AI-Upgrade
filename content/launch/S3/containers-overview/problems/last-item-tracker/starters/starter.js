const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. A JS array with push, pop and a[a.length - 1] fits the log.
function solve(data) {
  // TODO: return the lines to print (one per 'last')
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
