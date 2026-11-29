const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]);
const p = Number(data[1]);
if (a === 1 && p === 1) {
    console.log("ALLOWED");
} else {
    console.log("NOT ALLOWED");
}
