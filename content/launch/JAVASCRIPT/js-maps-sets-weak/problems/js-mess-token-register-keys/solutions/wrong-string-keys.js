const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(s => s.length);

function makeRegister() {
    const plates = new Map();
    return {
        add(key) {
            const now = (plates.get(String(key)) ?? 0) + 1;
            plates.set(String(key), now);
            return now;
        },
        count(key) {
            return plates.get(String(key)) ?? 0;
        },
        size() {
            return plates.size;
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
