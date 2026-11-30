const lines = require("fs").readFileSync(0, "utf8").split("\n");   // split on newlines only
const address = lines[0];
console.log("Deliver to: " + address);
