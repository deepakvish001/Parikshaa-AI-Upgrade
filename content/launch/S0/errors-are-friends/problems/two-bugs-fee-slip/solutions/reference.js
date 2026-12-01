const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const name = data[0];
const f = Number(data[1]);
console.log("Student: " + name);
console.log("Fee: Rs. " + f);
