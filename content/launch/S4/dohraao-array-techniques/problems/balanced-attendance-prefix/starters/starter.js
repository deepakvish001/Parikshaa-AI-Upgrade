const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0);

function solve(n, s) {
  // TODO: s is the register, a string of n letters P, A, L.
  // Return how many of the lengths 1..n have as many P as A in their first days.
  return 0;
}

process.stdout.write(String(solve(Number(data[0]), data[1])) + "\n");
