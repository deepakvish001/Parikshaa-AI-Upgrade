const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. Parse each time once; don't sort the text.
function solve(data) {
  // TODO: return the lines to print, each as HH:MM:SS
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
