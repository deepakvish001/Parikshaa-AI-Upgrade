function makeCard(name, price) {
    return {
        [name]: 0,
        refused: 0,
        get plates() {
            return Math.floor(this[name] / price);
        },
        set topup(x) {
            if (x > 0) this[name] += x;
            else this.refused++;
        },
    };
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let p = 0;
const name = data[p++];
const price = Number(data[p++]);
const q = Number(data[p++]);
const card = makeCard(name, price);
const out = [];
for (let i = 0; i < q; i++) {
    const kind = data[p++];
    const x = Number(data[p++]);
    if (kind === "top") card.topup = x;
    else card[name] = x;
    out.push(card[name] + " " + card.plates + " " + card.refused);
}
console.log(out.join("\n"));
