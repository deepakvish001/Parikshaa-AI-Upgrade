const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, d, then w[1..n]. Return the line to print:
  // the smallest tempo capacity that ships every parcel, in order, within d days.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
