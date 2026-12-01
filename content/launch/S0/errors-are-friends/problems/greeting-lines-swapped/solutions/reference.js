const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const name = data[0];
const line = "Good morning, " + name;
console.log(line);
console.log("Your class starts at 9");
