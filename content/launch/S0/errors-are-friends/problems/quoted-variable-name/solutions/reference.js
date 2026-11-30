const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const name = data[0];
const line = "Welcome, " + name + "!";
console.log(line);
