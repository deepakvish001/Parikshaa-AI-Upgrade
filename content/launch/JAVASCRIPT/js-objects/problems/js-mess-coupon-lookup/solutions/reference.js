function couponsLeft(book, roll) {
    return book[roll]?.mess?.coupons ?? "no record";
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let p = 0;
const n = Number(data[p++]);
const q = Number(data[p++]);
const book = {};
for (let i = 0; i < n; i++) {
    const roll = data[p++];
    const what = data[p++];
    if (what === "nomess") book[roll] = {};
    else if (what === "nocoupons") book[roll] = { mess: {} };
    else book[roll] = { mess: { coupons: Number(what) } };
}
const out = [];
for (let i = 0; i < q; i++) out.push(String(couponsLeft(book, data[p++])));
console.log(out.join("\n"));
