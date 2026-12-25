// TODO: your code here
function runLaundry(book, ops) {
    return [];
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let p = 0;
const q = Number(data[p++]);
const ops = [];
for (let i = 0; i < q; i++) {
    const kind = data[p++];
    const bed = Number(data[p++]);
    if (kind === "count") ops.push([kind, bed, Number(data[p++])]);
    else ops.push([kind, bed]);
}
const book = {};
const out = runLaundry(book, ops).map(String);
out.push("beds " + Object.keys(book).length);
console.log(out.join("\n"));
