const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. shift() and unshift() are slow on a long array.
function solve(data) {
  // TODO: return one line per ship / return (a parcel id or EMPTY), then the line from front to back
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
