function runLaundry(book, ops) {
    const answers = [];
    for (const [kind, bed, x] of ops) {
        if (kind === "list") {
            if (!(bed in book)) book[bed] = undefined;
        } else if (kind === "count") {
            book[bed] = x;
        } else if (kind === "leave") {
            delete book[bed];
        } else if (book[bed] === undefined) {
            answers.push("gone");
        } else {
            answers.push(book[bed] === undefined ? "waiting" : book[bed]);
        }
    }
    return answers;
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
