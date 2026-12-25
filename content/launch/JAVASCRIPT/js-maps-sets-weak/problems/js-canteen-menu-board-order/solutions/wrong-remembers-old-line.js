const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(s => s.length);

function makeBoard() {
    const dishes = new Map();
    return {
        put(code, price) {
            dishes.set(code, price);
        },
        remove(code) {
            const had = dishes.get(code) !== undefined;
            if (had) dishes.set(code, undefined);
            return had;
        },
        top() {
            const first = [...dishes].find(e => e[1] !== undefined);
            return first ? first[0] : "-";
        },
        lines() {
            return [...dishes].filter(e => e[1] !== undefined).map(([code, price]) => code + ":" + price);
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
