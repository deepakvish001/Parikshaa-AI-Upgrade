const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print.
function solve(data) {
  // TODO: data is t, then the t words: 1 line "blocks longest" per word
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
