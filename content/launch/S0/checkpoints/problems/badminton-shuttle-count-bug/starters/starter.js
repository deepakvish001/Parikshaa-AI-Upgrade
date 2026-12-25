const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const tubes = Number(data[0]);    // the number of tubes is already read
const each = Number(data[1]);    // the shuttles in one tube are already read
const loose = Number(data[2]);    // the loose shuttles are already read

// this runs, but gives a Wrong Answer: find and fix the bug
const total = tubes + each + loose;
console.log(`Shuttles: ${total}`);
