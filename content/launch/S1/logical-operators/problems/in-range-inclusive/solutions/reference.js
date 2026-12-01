const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const x = Number(data[0]);
const lo = Number(data[1]);
const hi = Number(data[2]);
if (lo <= x && x <= hi) {
    console.log("INSIDE");
} else {
    console.log("OUTSIDE");
}
