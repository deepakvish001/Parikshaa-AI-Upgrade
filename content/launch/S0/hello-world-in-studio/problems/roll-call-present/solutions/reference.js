const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const r = parseInt(data[0], 10);
const line = "Roll " + r + ": Present";
console.log(line);
