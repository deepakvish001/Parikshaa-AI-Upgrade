function readRegister(ops) {
    const book = {};
    for (const [kind, label, x] of ops) {
        if (kind === "add") book[label] = (book[label] ?? 0) + x;
        else if (label in book) book[label] = 0;
    }
    return Object.entries(book).map(([label, total]) => label + ":" + total);
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let p = 0;
const q = Number(data[p++]);
const ops = [];
for (let i = 0; i < q; i++) {
    const kind = data[p++];
    const label = data[p++];
    if (kind === "add") ops.push([kind, label, Number(data[p++])]);
    else ops.push([kind, label]);
}
const rows = readRegister(ops);
console.log(rows.length ? rows.join(" ") : "empty");
