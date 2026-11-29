const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const lines = [];
for (let r = 1; r <= 3; r++) {
    let last = 0;
    for (let j = 1; j <= n; j++) {
        let w;
        if (j % 4 === 2) w = 1;
        else if (j % 4 === 0) w = 3;
        else w = 2;
        if (w === r) last = j;
    }
    let row = "";
    for (let j = 1; j <= last; j++) {
        let w;
        if (j % 4 === 2) w = 1;
        else if (j % 4 === 0) w = 3;
        else w = 2;
        row += (w === r) ? "*" : " ";
    }
    lines.push(row);
}
console.log(lines.join("\n"));
