const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. On a tie, the student who came first is the topper.
function solve(data) {
  // TODO: return the lines to print (just the topper's name)
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
