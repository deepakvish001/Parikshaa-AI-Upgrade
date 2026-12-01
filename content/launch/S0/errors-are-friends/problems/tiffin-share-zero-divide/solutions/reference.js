const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const total = Number(data[0]);
const people = Number(data[1]);
const absent = Number(data[2]);
const share = total / people;
console.log(share);
