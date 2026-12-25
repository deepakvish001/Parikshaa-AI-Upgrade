// Write remember here: it returns a function get(shelf, title).
function remember(lookup, cap, life, now) {
    return (shelf, title) => lookup(shelf, title);
}

const lines = require("fs").readFileSync(0, "utf8").split("\n");
const [cap, life, q] = lines[0].split(" ").map(Number);
const server = new Map();
let clock = 0;
let calls = 0;
const lookup = (shelf, title) => {
    calls++;
    const found = server.get(shelf + " " + title);
    return found === undefined ? -1 : found;
};
const get = remember(lookup, cap, life, () => clock);
const out = [];
for (let i = 1; i <= q; i++) {
    const p = lines[i].split(" ");
    if (p[0] === "t") clock += Number(p[1]);
    else if (p[0] === "s") server.set(p[1] + " " + p[2], Number(p[3]));
    else {
        const answer = get(p[1], p[2]);
        out.push(`${answer} ${calls}`);
    }
}
out.push(calls);
console.log(out.join("\n"));
