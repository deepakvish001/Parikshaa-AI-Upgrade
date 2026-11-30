const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const k = Number(data[1]);
const out = [];
for (let m = k; m <= n; m += k) {  // k, 2k, 3k, ... while m <= n
    out.push(m);
}
console.log(out.join(" "));
