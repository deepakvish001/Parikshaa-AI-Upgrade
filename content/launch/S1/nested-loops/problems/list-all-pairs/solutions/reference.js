const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const lines = [];
for (let i = 1; i <= n; i++) {
    for (let j = i + 1; j <= n; j++) {
        lines.push(i + " " + j);
    }
}
if (lines.length > 0) {
    console.log(lines.join("\n"));
}
