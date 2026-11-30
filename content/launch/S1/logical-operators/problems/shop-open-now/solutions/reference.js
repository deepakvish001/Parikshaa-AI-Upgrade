const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const o = Number(data[0]), c = Number(data[1]), t = Number(data[2]);
const dayOpen = o < c && o <= t && t < c;
const nightOpen = o > c && (t >= o || t < c);
if (dayOpen || nightOpen) {
    console.log("OPEN");
} else {
    console.log("CLOSED");
}
