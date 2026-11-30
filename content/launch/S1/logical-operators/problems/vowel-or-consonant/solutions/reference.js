const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const c = data[0];
if (c === "a" || c === "e" || c === "i" || c === "o" || c === "u") {
    console.log("VOWEL");
} else {
    console.log("CONSONANT");
}
