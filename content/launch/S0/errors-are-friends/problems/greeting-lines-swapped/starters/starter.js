const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const name = data[0];   // the student's name is already read

// this runs, but gives a Wrong Answer: find and fix the bug
console.log("Your class starts at 9");
console.log("Good morning, " + name);
