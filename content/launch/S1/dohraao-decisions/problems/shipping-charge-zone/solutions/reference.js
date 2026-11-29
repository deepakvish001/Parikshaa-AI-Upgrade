const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const z = data[0];
const g = Number(data[1]);
let valid = true;
let base = 0;
switch (z) {
    case "A": base = 40; break;
    case "B": base = 60; break;
    case "C": base = 90; break;
    default: valid = false;
}
if (!valid) {
    console.log("INVALID");
} else {
    const over = g - 500;
    let steps = 0;
    if (over > 0) {
        steps = Math.floor((over + 499) / 500);
    }
    console.log(base + 10 * steps);
}
