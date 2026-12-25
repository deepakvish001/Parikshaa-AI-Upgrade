function countSlips(n, k, codes) {
    const seen = new Map();
    let total = 0;
    for (let j = 0; j < n; j++) {
        const code = codes[j];
        for (let p = 0; p + 1 < code.length; p++) {
            if (code[p] !== code[p + 1]) {
                const other = code.slice(0, p) + code[p + 1] + code[p] + code.slice(p + 2);
                total += seen.get(other) || 0;
            }
        }
        seen.set(code, (seen.get(code) || 0) + 1);
        if (j >= k) seen.set(codes[j - k], seen.get(codes[j - k]) - 1);
    }
    return total;
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/);
const n = Number(data[0]), k = Number(data[1]);
console.log(String(countSlips(n, k, data.slice(2, 2 + n))));
