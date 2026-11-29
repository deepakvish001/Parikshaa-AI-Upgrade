const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const name = data[0];
console.log("Welcome to Parikshaa Studio");
console.log("Happy coding, " + name + "!");
