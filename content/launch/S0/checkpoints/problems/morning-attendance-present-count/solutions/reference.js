const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const total = Number(data[0]);   // the class list count is already read
const boys = Number(data[1]);   // the absent boys is already read
const girls = Number(data[2]);   // the absent girls is already read

const present = total - boys - girls;
console.log("Present: " + present);
