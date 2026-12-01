const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Order i needs printTime[i] minutes on the printer, then packTime[i] minutes on the packing table.
// Both stations handle one order at a time, in the same order. Return the earliest minute at
// which every order is packed.
function fastestFinish(printTime, packTime) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
