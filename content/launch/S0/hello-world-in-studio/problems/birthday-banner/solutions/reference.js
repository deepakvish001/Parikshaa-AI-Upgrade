const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const name = data[0];
const age = Number(data[1]);
console.log("Happy Birthday, " + name + "!");
console.log("You are " + age + " today.");
