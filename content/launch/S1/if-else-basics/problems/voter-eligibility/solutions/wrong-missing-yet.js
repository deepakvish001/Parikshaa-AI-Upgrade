const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const age = Number(data[0]);
if (age >= 18) {
    console.log("Can vote");
} else {
    console.log("Cannot vote");      // the word "yet" is missing
}
