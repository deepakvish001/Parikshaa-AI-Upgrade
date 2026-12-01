const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let p = 0;
const n1 = data[p++], n2 = data[p++], n3 = data[p++], q = data[p++];
const L1 = data.slice(p, p + n1); p += n1;   // the 3 timing counters' lists, each sorted
const L2 = data.slice(p, p + n2); p += n2;
const L3 = data.slice(p, p + n3); p += n3;
const out = [];
for (let t = 0; t < q; t++) {
    const p1 = data[p++], p2 = data[p++], p3 = data[p++], k = data[p++];
    // TODO: the k-th smallest time among the first p1, p2, p3 times of the 3 heats
    out.push(0);
}
process.stdout.write(out.join("\n") + "\n");
