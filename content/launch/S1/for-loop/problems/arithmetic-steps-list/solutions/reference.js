const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]);
const d = Number(data[1]);
const c = Number(data[2]);
let term = a;
const parts = [];
for (let i = 1; i <= c; i++) {
    parts.push(String(term));
    term += d;
}
console.log(parts.join(" "));
