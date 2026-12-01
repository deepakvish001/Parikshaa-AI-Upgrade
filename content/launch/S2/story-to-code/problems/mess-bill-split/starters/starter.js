const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the answer lines, for example ["4 friends pay 167", "2 friends pay 166"].
// When the bill splits exactly, return only one line.
function splitBill(T, n) {
  const lines = [];
  // TODO: your code here
  return lines;
}

const T = Number(data[0]), n = Number(data[1]);
process.stdout.write(splitBill(T, n).join("\n") + "\n");
