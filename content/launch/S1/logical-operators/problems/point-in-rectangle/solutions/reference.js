const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const [x1, y1, x2, y2] = data.slice(0, 4).map(Number);
const px = Number(data[4]), py = Number(data[5]);
const inX = x1 <= px && px <= x2;
const inY = y1 <= py && py <= y2;
if (!(inX && inY)) {
    console.log("OUTSIDE");
} else {
    if (px === x1 || px === x2 || py === y1 || py === y2) {
        console.log("BORDER");
    } else {
        console.log("INSIDE");
    }
}
