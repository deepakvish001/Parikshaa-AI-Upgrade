const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(s => s.length);

// Write makeRegister here
function makeRegister() {
    return { add(key) { return 0; }, count(key) { return 0; }, size() { return 0; } };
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
