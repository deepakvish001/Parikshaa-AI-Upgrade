const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: q, then x_1..x_q. Return the text to print:
  // 1 line per x with its factorization "p1^e1 p2^e2 ...", or "1" when x = 1.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
