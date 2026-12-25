const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(s => s.length);

function makeLog() {
    const seen = new Map();
    return {
        add(x) {
            const key = Object.is(x, -0) ? "-0" : x;
            const now = (seen.get(key) ?? 0) + 1;
            seen.set(key, now);
            return now;
        },
        kinds() {
            return seen.size;
        },
    };
}

const log = makeLog();
const n = Number(data[0]);
const out = [];
for (let i = 1; i <= n; i++) out.push(log.add(Number(data[i])));
console.log(out.join(" ") + "\n" + log.kinds());
