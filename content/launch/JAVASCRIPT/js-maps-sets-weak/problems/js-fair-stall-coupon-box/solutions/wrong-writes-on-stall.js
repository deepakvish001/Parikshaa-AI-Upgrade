const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(s => s.length);

function makeBox() {
    let count = 0;
    return {
        give(stall, c) {
            if (stall.coupons === undefined) count++;
            stall.coupons = (stall.coupons || 0) + c;
            return stall.coupons;
        },
        total(stall) {
            return stall.coupons || 0;
        },
        served() {
            return count;
        },
    };
}

const box = makeBox();
const stalls = [null];
const out = [];
let p = 0;
const q = Number(data[p++]);
for (let t = 0; t < q; t++) {
    const op = data[p++];
    if (op === "new") {
        stalls.push({ name: data[p++] });
    } else if (op === "copy") {
        stalls.push({ ...stalls[Number(data[p++])] });
    } else {
        const stall = stalls[Number(data[p++])];
        if (op === "rename") stall.name = data[p++];
        else if (op === "give") out.push(box.give(stall, Number(data[p++])));
        else out.push(box.total(stall));
    }
}
out.push(box.served());
console.log(out.join("\n"));
