const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let p = 0;
const m = data[p++], q = data[p++];
const c = data.slice(p, p + m);
p += m;
const out = [];
for (let j = 0; j < q; j++) {
    const g = data[p++];
    // TODO: the largest whole number of hours T that g torches can burn together
    out.push("0");
}
process.stdout.write(out.join("\n") + "\n");
