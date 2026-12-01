const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print.
function solve(data) {
  // TODO: data is t, then for each shipment n and the n bundles (colour, count): 1 line per shipment
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
