const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const name = data[0];
const train = Number(data[1]);
const coach = data[2];
console.log("Passenger: " + name);
console.log("Train: " + train);
console.log("Coach: " + coach);
