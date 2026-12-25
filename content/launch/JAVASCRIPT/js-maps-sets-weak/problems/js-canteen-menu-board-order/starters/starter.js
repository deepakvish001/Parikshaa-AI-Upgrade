const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(s => s.length);

// Write makeBoard here
function makeBoard() {
    return { put(code, price) {}, remove(code) { return false; }, top() { return "-"; }, lines() { return []; } };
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
