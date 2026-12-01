const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]), t = Number(data[1]), f = Number(data[2]);
const full = a * 100 >= 75 * t;
const medical = f === 1 && a * 100 >= 60 * t;
if (full || medical) {
    console.log("ALLOWED");
} else {
    console.log("DETAINED");
}
