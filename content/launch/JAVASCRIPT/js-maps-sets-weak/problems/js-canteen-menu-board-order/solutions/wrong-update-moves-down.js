const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(s => s.length);

function makeBoard() {
    const dishes = new Map();
    return {
        put(code, price) {
            dishes.delete(code);
            dishes.set(code, price);
        },
        remove(code) {
            return dishes.delete(code);
        },
        top() {
            return dishes.size ? dishes.keys().next().value : "-";
        },
        lines() {
            return [...dishes].map(([code, price]) => code + ":" + price);
        },
    };
}

const board = makeBoard();
const out = [];
let p = 0;
const q = Number(data[p++]);
for (let t = 0; t < q; t++) {
    const op = data[p++];
    if (op === "put") {
        const code = data[p++];
        board.put(code, Number(data[p++]));
    } else if (op === "remove") {
        out.push(board.remove(data[p++]) ? "yes" : "no");
    } else if (op === "top") {
        out.push(board.top());
    } else {
        out.push(board.lines().join(" ") || "-");
    }
}
out.push("end");
console.log(out.join("\n"));
