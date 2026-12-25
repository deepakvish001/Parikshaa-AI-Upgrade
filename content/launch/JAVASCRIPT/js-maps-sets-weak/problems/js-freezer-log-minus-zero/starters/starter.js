const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(s => s.length);

// Write makeLog here
function makeLog() {
    return { add(x) { return 0; }, kinds() { return 0; } };
}

const log = makeLog();
const n = Number(data[0]);
const out = [];
for (let i = 1; i <= n; i++) out.push(log.add(Number(data[i])));
console.log(out.join(" ") + "\n" + log.kinds());
