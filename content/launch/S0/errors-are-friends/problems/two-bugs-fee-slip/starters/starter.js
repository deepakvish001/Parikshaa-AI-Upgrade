const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const name = data[0];          // the student's name is already read
const f = Number(data[1]);     // the fee is already read

// this runs, but gives a Wrong Answer: find and fix the 2 bugs
console.log("Studnet: " + name);
console.log("Fee: Rs." + f);
