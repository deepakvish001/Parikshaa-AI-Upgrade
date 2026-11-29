const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]);
const b = Number(data[1]);
const start = a % 2 === 1 ? a : a + 1;
const parts = [];
for (let i = start; i <= b; i += 2) {
    parts.push(i);
}
console.log(parts.join(" "));
