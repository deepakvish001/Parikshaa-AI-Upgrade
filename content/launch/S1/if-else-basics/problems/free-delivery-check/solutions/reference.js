const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const x = Number(data[0]);
if (x >= 499) {              // "499 or more" means >=
    console.log("FREE");
    console.log(String(x));
} else {
    console.log("FEE 40");
    console.log(String(x + 40));
}
