const tokens = require("fs").readFileSync(0, "utf8").split("\n");

// TODO: write diff(oldTree, newTree)
function diff(oldTree, newTree) {
    return [];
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
