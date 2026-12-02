const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, then a[1..n]. The values go up to 10^18, above 2^53,
  // so use BigInt(data[i]). Return the line to print: the largest d, or -1.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
