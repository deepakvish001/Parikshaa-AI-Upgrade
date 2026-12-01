const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, then the n sorted token numbers. Return the
  // 2 lines to print: k, then the k numbers kept, in order.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
