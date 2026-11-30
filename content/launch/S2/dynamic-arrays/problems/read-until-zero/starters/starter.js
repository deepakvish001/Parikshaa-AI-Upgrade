const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// data is the list of input words. Return an array of the numbers before the 0 marker.
function readUntilZero(data) {
  const v = [];
  // TODO: your code here
  return v;
}

// Return a new array with the values of v, from the last to the first.
function reversedList(v) {
  const r = [];
  // TODO: your code here
  return r;
}

const v = readUntilZero(data);
const r = reversedList(v);
process.stdout.write(v.length + "\n" + r.join(" ") + "\n");
