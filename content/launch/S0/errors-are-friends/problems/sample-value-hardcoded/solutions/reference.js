const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const b = parseInt(data[0], 10);
const line = "Bus " + b + " is leaving now.";
console.log(line);
