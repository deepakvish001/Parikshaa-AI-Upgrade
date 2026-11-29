const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const c = data[0];
// a nested ternary that runs out of places: the last choice is "GO", so every other letter is GO too
console.log(c === "R" ? "STOP" : c === "Y" ? "WAIT" : "GO");
