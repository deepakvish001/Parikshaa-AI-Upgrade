// Breaks the input into words and glues them back with single spaces.
// Looks right, but 2 spaces in a row become 1, so the line is no longer exactly as given.
const words = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
console.log("Deliver to: " + words.join(" "));
