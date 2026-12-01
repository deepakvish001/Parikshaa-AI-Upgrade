const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print.
function solve(data) {
  // TODO: data is n, m, then the n rows: return the n rows after every pebble has fallen
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
