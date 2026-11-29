const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]), b = Number(data[1]);
const c = Number(data[2]), d = Number(data[3]);
if (a <= d && c <= b) {
    console.log("YES");
} else {
    console.log("NO");
}
