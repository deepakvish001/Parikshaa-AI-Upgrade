const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return 1 line for every list.
function solve(data) {
  // TODO: data is q, then q lists, each as k followed by k values
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
