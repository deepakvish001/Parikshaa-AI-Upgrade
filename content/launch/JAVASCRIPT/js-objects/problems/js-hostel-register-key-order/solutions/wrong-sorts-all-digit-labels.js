function readRegister(ops) {
    const book = {};
    for (const [kind, label, x] of ops) {
        if (kind === "add") book[label] = (book[label] ?? 0) + x;
        else delete book[label];
    }
    const all = Object.entries(book);
    const nums = all.filter(([k]) => /^\d+$/.test(k)).sort((a, b) => Number(a[0]) - Number(b[0]));
    const words = all.filter(([k]) => !/^\d+$/.test(k));
    return [...nums, ...words].map(([label, total]) => label + ":" + total);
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
