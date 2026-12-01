const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print.
function solve(data) {
  // TODO: data is q, then q pairs (T, hh:mm) or (C, angle): 1 line per question,
  // the exact angle (like 7.5 or 90) or the count
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
