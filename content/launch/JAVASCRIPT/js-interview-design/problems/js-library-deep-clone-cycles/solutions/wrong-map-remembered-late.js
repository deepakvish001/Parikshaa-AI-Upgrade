const tokens = require("fs").readFileSync(0, "utf8").split("\n");

class Card {}

function deepClone(value) {
    const seen = new Map();
    function copy(v) {
        if (v === null || typeof v !== "object") return v;
        if (seen.has(v)) return seen.get(v);
        if (Array.isArray(v)) {
            const out = [];
            seen.set(v, out);
            for (const x of v) out.push(copy(x));
            return out;
        }
        if (v instanceof Map) {
            const out = new Map();
            for (const [k, x] of v) out.set(copy(k), copy(x));
            seen.set(v, out);
            return out;
        }
        if (v instanceof Set) {
            const out = new Set();
            seen.set(v, out);
            for (const x of v) out.add(copy(x));
            return out;
        }
        const out = Object.create(Object.getPrototypeOf(v));
        seen.set(v, out);
        for (const key of Object.keys(v)) out[key] = copy(v[key]);
        return out;
    }
    return copy(value);
}

function typeOf(v) {
    if (Array.isArray(v)) return "A";
    if (v instanceof Map) return "M";
    if (v instanceof Set) return "S";
    if (v instanceof Card) return "C";
    return Object.getPrototypeOf(v) === Object.prototype ? "O" : "?";
}

function partsOf(v) {
    if (Array.isArray(v)) return v.slice();
    if (v instanceof Set) return [...v];
    if (v instanceof Map) return [...v].flat(1);
    return Object.keys(v).flatMap((k) => [{ key: k }, v[k]]);
}

function walk(root) {
    const list = [root];
    const id = new Map([[root, 0]]);
    for (let i = 0; i < list.length && list.length <= 2000; i++) {
        for (const x of partsOf(list[i])) {
            if (x !== null && typeof x === "object" && !("key" in x && Object.keys(x).length === 1 && typeof x.key === "string") && !id.has(x)) {
                id.set(x, list.length);
                list.push(x);
            }
        }
    }
    return { list, id };
}

function dump(root, out) {
    const { list, id } = walk(root);
    out.push(String(list.length));
    for (const v of list.slice(0, 2000)) {
        const parts = partsOf(v);
        const type = typeOf(v);
        const count = type === "A" || type === "S" ? parts.length : parts.length / 2;
        const words = parts.map((x) => (typeof x !== "object" ? String(x) : id.has(x) ? "@" + id.get(x) : x.key));
        out.push([type, count, ...words].join(" "));
    }
}

const [n, q] = tokens[0].split(" ").map(Number);
const rows = tokens.slice(1, n + 1).map((r) => r.trim().split(" "));
const nodes = rows.map(([t]) => (t === "A" ? [] : t === "M" ? new Map() : t === "S" ? new Set() : t === "C" ? new Card() : {}));
const value = (w) => (w[0] === "@" ? nodes[Number(w.slice(1))] : Number(w));
rows.forEach(([t, k, ...rest], i) => {
    const node = nodes[i];
    for (let j = 0; j < Number(k); j++) {
        if (t === "A") node.push(value(rest[j]));
        else if (t === "S") node.add(value(rest[j]));
        else if (t === "M") node.set(value(rest[2 * j]), value(rest[2 * j + 1]));
        else node[rest[2 * j]] = value(rest[2 * j + 1]);
    }
});

const copy = deepClone(nodes[0]);
const originals = new Set(nodes);
const targets = walk(copy).list;
const shared = targets.filter((v) => originals.has(v)).length;
for (let j = 0; j < q; j++) {
    const [i, x] = tokens[n + 1 + j].split(" ").map(Number);
    const t = targets[i];
    if (t === undefined) continue;
    if (Array.isArray(t)) t.push(x);
    else if (t instanceof Set) t.add(x);
    else if (t instanceof Map) t.set(x, x);
    else t.new = x;
}
const out = [];
dump(nodes[0], out);
dump(copy, out);
out.push("shared " + shared);
console.log(out.join("\n"));
