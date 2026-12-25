const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const target = Number(data[0]);    // the target is already read
const scored = Number(data[1]);    // the runs scored are already read
const overs = Number(data[2]);    // the overs in the match are already read
const bowled = Number(data[3]);    // the balls bowled are already read

const runs = target - scored;
const balls = overs * 6 - bowled;
console.log(`Runs needed: ${runs}`);
console.log(`Balls left: ${balls}`);
