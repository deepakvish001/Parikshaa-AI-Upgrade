const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print.
function solve(data) {
  // TODO: data is t, then for each tray n, m and n designs: 1 answer line per tray
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
