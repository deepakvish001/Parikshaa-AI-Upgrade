function remember(lookup, cap, life, now) {
    const store = new Map();
    return function get(shelf, title) {
        const key = shelf + " " + title;
        if (store.has(key)) {
            const entry = store.get(key);
            store.delete(key);
            if (now() - entry.savedAt < life) {
                store.set(key, { value: entry.value, savedAt: now() });
                return entry.value;
            }
        }
        const value = lookup(shelf, title);
        if (value !== -1) {
            if (store.size === cap) store.delete(store.keys().next().value);
            store.set(key, { value, savedAt: now() });
        }
        return value;
    };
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
