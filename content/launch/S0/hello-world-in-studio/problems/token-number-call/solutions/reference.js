const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = parseInt(data[0], 10);
const line = "Token " + t + ", please come to counter 1.";
console.log(line);
