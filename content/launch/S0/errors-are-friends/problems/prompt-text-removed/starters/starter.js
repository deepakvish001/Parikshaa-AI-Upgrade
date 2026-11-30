const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]);   // the patient's age is already read

// this runs, but gives a Wrong Answer: find and fix the bug
console.log("Enter your age:");
console.log("Age: " + a);
