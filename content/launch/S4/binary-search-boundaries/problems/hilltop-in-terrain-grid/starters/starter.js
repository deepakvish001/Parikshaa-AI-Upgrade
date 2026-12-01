const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let p = 0;
const n = data[p++], m = data[p++], q = data[p++];
const H = data.slice(p, p + n * m);   // H[r * m + c]: height of row r, column c (0-based)
p += n * m;
const out = [];
for (let t = 0; t < q; t++) {
    const c1 = data[p++], c2 = data[p++];
    // TODO: follow the ranger's rule on columns c1..c2 and print the cell it stops on
    out.push("0 0");
}
process.stdout.write(out.join("\n") + "\n");
