const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const m = Number(data[0]);
if (m >= 33) {               // "33 or more" means >=
    console.log("PASS");
} else {
    console.log("FAIL");
}
