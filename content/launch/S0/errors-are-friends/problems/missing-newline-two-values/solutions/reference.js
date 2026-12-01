const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const runs = parseInt(data[0], 10);
const balls = parseInt(data[1], 10);
console.log("Runs: " + runs);
console.log("Balls: " + balls);
