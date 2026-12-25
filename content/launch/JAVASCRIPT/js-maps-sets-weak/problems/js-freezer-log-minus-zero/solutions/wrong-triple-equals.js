const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(s => s.length);

function makeLog() {
    const seen = [];
    return {
        add(x) {
            let e = seen.find(p => p[0] === x);
            if (!e) seen.push(e = [x, 0]);
            return ++e[1];
        },
        kinds() {
            return seen.length;
        },
    };
}

const log = makeLog();
const n = Number(data[0]);
const out = [];
for (let i = 1; i <= n; i++) out.push(log.add(Number(data[i])));
console.log(out.join(" ") + "\n" + log.kinds());
