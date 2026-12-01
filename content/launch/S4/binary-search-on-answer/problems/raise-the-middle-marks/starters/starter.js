// k can reach 10^18, beyond 2^53: read it with BigInt(tok[i]).
const tok = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(tok[0]), q = Number(tok[1]);
const a = tok.slice(2, 2 + n).map(Number);
const out = [];
for (let t = 0; t < q; t++) {
    const k = BigInt(tok[2 + n + t]);
    // TODO: the largest median the class can reach with at most k grace marks
    out.push("0");
}
process.stdout.write(out.join("\n") + "\n");
