const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input. Return the text to print.
  // read n and the n amounts, then print the largest total that both teams
  // can count without sharing a box.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
