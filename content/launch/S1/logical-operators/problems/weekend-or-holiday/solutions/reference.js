const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const d = Number(data[0]);
const h = Number(data[1]);
if (d === 6 || d === 7 || h === 1) {
    console.log("OFF");
} else {
    console.log("WORK");
}
