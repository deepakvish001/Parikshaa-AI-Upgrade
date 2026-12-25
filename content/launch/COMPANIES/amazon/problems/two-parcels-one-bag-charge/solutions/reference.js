function minBagCharge(w, limit) {
    w.sort((a, b) => b - a);
    const alone = [];
    let charge = 0;
    for (const x of w) {
        if (alone.length && alone[alone.length - 1] + x <= limit) {
            alone.pop();
        } else {
            alone.push(x);
            charge += x;
        }
    }
    return charge;
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
console.log(String(minBagCharge(data.slice(2, 2 + data[0]), data[1])));
