const data = require("fs").readFileSync(0, "utf8").split("\n");

function battingOrder(note) {
// TODO: your code here
return "";
}

const t = Number(data[0]);
const out = [];
for (let i = 1; i <= t; i++) out.push(battingOrder(data[i] ?? ""));
console.log(out.join("\n"));
