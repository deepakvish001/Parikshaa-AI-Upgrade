const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(n, k, s) {
  // TODO: s is a string of n characters 0/1. Return the longest run of 1s you can get by
  // changing at most k 0s to 1s.
  return "";
}

process.stdout.write(String(solve(Number(data[0]), Number(data[1]), data[2])) + "\n");
