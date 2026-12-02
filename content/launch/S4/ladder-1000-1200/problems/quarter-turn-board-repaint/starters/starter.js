const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: read n and the n rows of 0 and 1.
  // Print the fewest squares to repaint so the board looks the same after a quarter turn.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
