const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, q, the rack labels s, the query letters t.
  // Return the line to print: for each query letter, the first label after it (wrapping round).
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
