const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let p = 0;
const n = data[p++], m = data[p++], q = data[p++];
const A = data.slice(p, p + n);   // shelf A, sorted prices
p += n;
const B = data.slice(p, p + m);   // shelf B, sorted prices
p += m;
const out = [];
for (let t = 0; t < q; t++) {
    const l1 = data[p++], r1 = data[p++], l2 = data[p++], r2 = data[p++];
    // TODO: the lower middle price of A[l1..r1] and B[l2..r2] together, and how many packets have it
    out.push("0 0");
}
process.stdout.write(out.join("\n") + "\n");
