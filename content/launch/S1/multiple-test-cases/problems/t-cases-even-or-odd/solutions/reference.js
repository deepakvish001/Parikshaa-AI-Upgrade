const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = Number(data[0]);
const out = [];
for (let tc = 1; tc <= t; tc++) {
    // n can be up to 10^18 in size, past 2^53, so read it as a BigInt
    const n = BigInt(data[tc]);
    out.push(n % 2n === 0n ? "EVEN" : "ODD");
}
console.log(out.join("\n"));
