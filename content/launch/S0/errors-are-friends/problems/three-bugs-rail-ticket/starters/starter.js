const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const name = data[0];            // the passenger's name is already read
const train = Number(data[1]);   // the train number is already read
const coach = data[2];           // the coach is already read

// this runs, but gives a Wrong Answer: find and fix the 3 bugs
console.log("DEBUG name=" + name + " train=" + train + " coach=" + coach);
console.log("Passenger: " + name);
console.log("Train: " + coach);
console.log("Coch: " + train);
