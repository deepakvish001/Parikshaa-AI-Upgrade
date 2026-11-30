const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]);
const b = Number(data[1]);
const da = Math.abs(a) % 10;
const db = Math.abs(b) % 10;
if (da === db) {
    console.log("SAME");
} else {
    console.log("DIFFERENT");
}
