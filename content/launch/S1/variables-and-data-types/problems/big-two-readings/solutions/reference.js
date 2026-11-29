const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const start = Number(data[0]);
const end = Number(data[1]);
console.log("Start: " + start);
console.log("End: " + end);
