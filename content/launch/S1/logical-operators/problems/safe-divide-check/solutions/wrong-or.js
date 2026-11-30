const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]);
const b = Number(data[1]);
// || instead of &&: as soon as b is not 0, the whole condition is true, so it says YES for every b != 0
if (b !== 0 || a % b === 0) {
    console.log("YES");
} else {
    console.log("NO");
}
