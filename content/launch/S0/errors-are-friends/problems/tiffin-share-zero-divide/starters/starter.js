const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const total = Number(data[0]);    // the tiffin bill is already read
const people = Number(data[1]);   // the number of people who ate is already read
const absent = Number(data[2]);   // the number of people who went home is already read

// this runs, but gives a Wrong Answer: find and fix the bug
const share = total / absent;
console.log(share);
