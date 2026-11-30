const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const age = Number(data[0]);
if (age >= 18) {             // "18 or more" means >=
    console.log("Can vote");
} else {
    console.log("Cannot vote yet");
}
