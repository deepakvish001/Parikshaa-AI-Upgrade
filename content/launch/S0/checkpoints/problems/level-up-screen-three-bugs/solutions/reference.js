const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const name = data[0];    // the player's name is already read
const level = Number(data[1]);    // the finished level is already read

const after = level + 1;
console.log(`Player: ${name}`);
console.log(`Level: ${level}`);
console.log(`Next level: ${after}`);
