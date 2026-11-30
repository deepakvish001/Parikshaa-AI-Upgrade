const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const name = data[0];
const roll = Number(data[1]);
const room = Number(data[2]);
console.log("Name: " + name);
console.log("Roll: " + roll);
console.log("Room: " + room);
