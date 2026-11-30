const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const b = parseInt(data[0], 10);   // the bus number is already read

// this runs, but gives a Wrong Answer: find and fix the bug
console.log("Bus " + 47 + " is leaving now.");
