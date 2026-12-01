const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print.
function solve(data) {
  // TODO: data is t, then for each race n and the n times: 1 line per race, the gap or -1
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
