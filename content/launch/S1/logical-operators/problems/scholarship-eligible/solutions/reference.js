const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const m = Number(data[0]);
const y = Number(data[1]);
const s = Number(data[2]);
if ((m >= 85 && y <= 250000) || (s === 1 && m >= 60)) {
    console.log("ELIGIBLE");
} else {
    console.log("NOT ELIGIBLE");
}
