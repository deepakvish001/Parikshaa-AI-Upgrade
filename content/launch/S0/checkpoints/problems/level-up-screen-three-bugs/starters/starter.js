const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const name = data[0];    // the player's name is already read
const level = Number(data[1]);    // the finished level is already read

// this runs, but gives a Wrong Answer: find and fix the 3 bugs
const after = level;
console.log(`DEBUG ${name}`);
console.log(`Player: ${name}`);
console.log(`Levl: ${level}`);
console.log(`Next level: ${after}`);
