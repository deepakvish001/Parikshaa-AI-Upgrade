const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, then a[1..n]. Return the line to print:
  // the lcm of all the periods, or BIG if it is above 10^18.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
