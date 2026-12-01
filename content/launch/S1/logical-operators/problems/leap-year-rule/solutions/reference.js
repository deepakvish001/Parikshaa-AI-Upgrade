const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const y = Number(data[0]);
if ((y % 4 === 0 && y % 100 !== 0) || y % 400 === 0) {
    console.log("LEAP");
} else {
    console.log("NOT LEAP");
}
