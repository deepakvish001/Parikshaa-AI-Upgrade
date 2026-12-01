const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], k = data[1];
const s = new Array(n), d = new Array(n);   // s[i]: base price of row i, d[i]: price of 1 extra night
for (let i = 0; i < n; i++) {
    s[i] = data[2 + 2 * i];
    d[i] = data[3 + 2 * i];
}
// TODO: print the k-th smallest of the n * n prices s[i] + j * d[i] (j = 0 .. n - 1)
process.stdout.write("0\n");
