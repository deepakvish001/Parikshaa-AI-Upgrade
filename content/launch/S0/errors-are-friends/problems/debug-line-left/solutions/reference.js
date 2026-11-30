const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const length = Number(data[0]);
const width = Number(data[1]);
const line = "Plot: " + length + " by " + width;
console.log(line);
