const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0);

// Return a new string: s with every character x replaced by y.
// A JavaScript string cannot change, so build a new one.
function replaceChar(s, x, y) {
  // TODO: your code here
  return s;
}

process.stdout.write(replaceChar(data[0], data[1], data[2]) + "\n");
