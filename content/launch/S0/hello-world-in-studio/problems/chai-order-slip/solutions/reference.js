const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const name = data[0];
const cups = Number(data[1]);
console.log("Order for: " + name);
console.log("Cups: " + cups);
console.log("Thank you!");
