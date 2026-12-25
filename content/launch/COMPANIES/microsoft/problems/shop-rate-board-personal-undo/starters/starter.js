class PriceBoard {
    // TODO: your data goes here
    set(clerk, item, price) {
        // TODO: your code here
        return "OK";
    }
    remove(clerk, item) {
        // TODO: your code here
        return "OK";
    }
    undo(clerk) {
        // TODO: your code here
        return "OK";
    }
    redo(clerk) {
        // TODO: your code here
        return "OK";
    }
    price(item) {
        // TODO: your code here
        return "NONE";
    }
    who(item) {
        // TODO: your code here
        return "NONE";
    }
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let at = 0;
const board = new PriceBoard();
const out = [];
const q = Number(data[at++]);
for (let t = 0; t < q; t++) {
    const word = data[at++];
    const first = Number(data[at++]);
    let reply;
    if (word === "SET") {
        const item = Number(data[at++]);
        reply = board.set(first, item, Number(data[at++]));
    } else if (word === "REMOVE") reply = board.remove(first, Number(data[at++]));
    else if (word === "UNDO") reply = board.undo(first);
    else if (word === "REDO") reply = board.redo(first);
    else if (word === "PRICE") reply = board.price(first);
    else reply = board.who(first);
    out.push(reply);
}
console.log(out.join("\n"));
