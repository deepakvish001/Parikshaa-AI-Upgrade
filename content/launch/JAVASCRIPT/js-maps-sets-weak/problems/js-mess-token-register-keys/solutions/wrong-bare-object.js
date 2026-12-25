const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(s => s.length);

function makeRegister() {
    const plates = Object.create(null);
    return {
        add(key) {
            const now = (plates[key] || 0) + 1;
            plates[key] = now;
            return now;
        },
        count(key) {
            return plates[key] || 0;
        },
        size() {
            return Object.keys(plates).length;
        },
    };
}

const register = makeRegister();
const out = [];
let p = 0;
const q = Number(data[p++]);
for (let i = 0; i < q; i++) {
    const op = data[p++];
    if (op === "size") {
        out.push(register.size());
        continue;
    }
    const t = data[p++];
    const k = data[p++];
    const key = t === "n" ? Number(k) : k;
    out.push(op === "add" ? register.add(key) : register.count(key));
}
console.log(out.join("\n"));
