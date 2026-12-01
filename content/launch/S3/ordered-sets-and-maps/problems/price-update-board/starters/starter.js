const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. Return 1 line for every cheapest and priciest.
function solve(data) {
  // TODO: data is q, then q lines: "set" id price, "cheapest" or "priciest"
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
