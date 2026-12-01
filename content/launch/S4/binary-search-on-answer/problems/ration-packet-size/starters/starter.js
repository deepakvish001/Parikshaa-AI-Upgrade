const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, t, then a[1..n] (use BigInt: values reach 10^18).
  // Return the line to print: the smallest bag size and the bags it uses, or -1.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
