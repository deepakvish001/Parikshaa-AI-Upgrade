const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print.
function solve(data) {
  // TODO: data is t, then for each test n and n colours: 1 line "repaints ways" per test
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
