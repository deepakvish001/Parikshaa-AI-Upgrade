const tokens = require("fs").readFileSync(0, "utf8").split("\n");

function named(children) {
    let free = 0;
    return children.map((child, index) => ({ child, index, name: child.key === null ? "#" + free++ : child.key }));
}

function diff(oldTree, newTree) {
    const out = [];
    function visit(a, b, path) {
        if (a.tag !== b.tag) {
            out.push("REPLACE " + path);
            return;
        }
        if (a.value !== b.value) out.push("TEXT " + path + " " + b.value);
        const base = path === "/" ? "/" : path + "/";
        const before = named(a.children);
        const after = named(b.children);
        const old = new Map(before.map((e) => [e.name, e]));
        const kept = new Set(after.map((e) => e.name));
        for (const e of before) if (!kept.has(e.name)) out.push("REMOVE " + base + e.name);
        let last = -1;
        for (const e of after) {
            const was = old.get(e.name);
            if (was === undefined) {
                out.push("INSERT " + base + e.name + " " + e.index);
                continue;
            }
            if (was.index !== e.index) out.push("MOVE " + base + e.name + " " + e.index);
            else last = was.index;
            visit(was.child, e.child, base + e.name);
        }
    }
    visit(oldTree, newTree, "/");
    return out;
}

function build(from, count) {
    const stack = [];
    let root = null;
    for (let i = from; i < from + count; i++) {
        const [d, tag, key, value] = tokens[i].trim().split(" ");
        const node = { tag, key: key === "-" ? null : key, value, children: [] };
        const depth = Number(d);
        if (depth === 0) root = node;
        else stack[depth - 1].children.push(node);
        stack[depth] = node;
    }
    return root;
}

const [n, m] = tokens[0].split(" ").map(Number);
const patches = diff(build(1, n), build(1 + n, m));
console.log([patches.length, ...patches].join("\n"));
