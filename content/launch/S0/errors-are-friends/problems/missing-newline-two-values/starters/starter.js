const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const runs = parseInt(data[0], 10);    // the runs are already read
const balls = parseInt(data[1], 10);   // the balls are already read

// this runs, but gives a Wrong Answer: find and fix the bug
process.stdout.write("Runs: " + runs);
console.log("Balls: " + balls);
