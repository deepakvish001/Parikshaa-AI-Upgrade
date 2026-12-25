const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(s => s.length);

// Write the three functions here
function inAny(a, b) { return new Set(); }
function inBoth(a, b) { return new Set(); }
function onlyFirst(a, b) { return new Set(); }

const lists = new Map();
const work = { any: inAny, both: inBoth, only: onlyFirst };
const out = [];
let p = 0;
const q = Number(data[p++]);
for (let t = 0; t < q; t++) {
    const op = data[p++];
    const x = data[p++];
    if (op === "list") {
        const k = Number(data[p++]);
        lists.set(x, new Set(data.slice(p, p + k)));
        p += k;
    } else if (op === "add") {
        lists.get(x).add(data[p++]);
    } else if (op === "show") {
        const s = lists.get(x);
        out.push([s.size, ...s].join(" "));
    } else {
        const a = lists.get(data[p++]);
        const b = lists.get(data[p++]);
        lists.set(x, work[op](a, b));
    }
}
out.push("end");
console.log(out.join("\n"));
