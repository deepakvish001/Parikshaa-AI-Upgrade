const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input. Return the text to print.
  // read n, d and the n km marks, then print how many ways there are to choose
  // 3 different sites whose marks differ by at most d.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
