const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);

function solve(n, s) {
  // TODO: s is the sign as a string of n letters. Return the sign with only its vowels
  // (a e i o u, small and capital) in reverse order.
  return "";
}

process.stdout.write(String(solve(Number(data[0]), data[1])) + "\n");
