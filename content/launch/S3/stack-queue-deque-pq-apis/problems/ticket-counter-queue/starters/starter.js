const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. An array with a head index is a queue; avoid shift() per serve.
function solve(data) {
  // TODO: return one line per serve (a name or NOBODY) and per size
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
