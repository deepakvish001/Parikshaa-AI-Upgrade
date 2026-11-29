const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const oldScore = Number(data[0]);
const newScore = Number(data[1]);
let score = oldScore;
console.log("Before: " + score);
score = newScore;
console.log("After: " + score);
