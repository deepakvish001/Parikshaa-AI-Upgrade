const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = Number(data[0]);
let ptr = 1;
const out = [];
for (let tc = 1; tc <= t; tc++) {
    const n = Number(data[ptr]);
    ptr += 1;
    let best = 0;
    for (let i = 0; i < n; i++) {
        // a number can be 10^18, past 2^53, so add its digits straight from the text
        const word = data[ptr];
        ptr += 1;
        let s = 0;
        for (let k = 0; k < word.length; k++) {
            s += word.charCodeAt(k) - 48;
        }
        if (s > best) {
            best = s;
        }
    }
    out.push(String(best));
}
console.log(out.join("\n"));
