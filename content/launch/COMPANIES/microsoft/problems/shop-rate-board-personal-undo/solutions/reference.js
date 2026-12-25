class PriceBoard {
    constructor() {
        this.top = new Map();
        this.done = new Map();
        this.undone = new Map();
    }
    set(clerk, item, price) {
        const change = { clerk, item, price, prev: this.top.get(item) };
        this.top.set(item, change);
        if (!this.done.has(clerk)) this.done.set(clerk, []);
        this.done.get(clerk).push(change);
        this.undone.set(clerk, []);
        return "OK";
    }
    remove(clerk, item) {
        if (this.price(item) === "NONE") return "NO_ITEM";
        return this.set(clerk, item, 0);
    }
    undo(clerk) {
        const stack = this.done.get(clerk);
        if (!stack || stack.length === 0) return "NOTHING_TO_UNDO";
        const change = stack[stack.length - 1];
        if (this.top.get(change.item) !== change) return "BLOCKED";
        this.top.set(change.item, change.prev);
        if (!this.undone.has(clerk)) this.undone.set(clerk, []);
        this.undone.get(clerk).push(stack.pop());
        return "OK";
    }
    redo(clerk) {
        const stack = this.undone.get(clerk);
        if (!stack || stack.length === 0) return "NOTHING_TO_REDO";
        const change = stack[stack.length - 1];
        if (this.top.get(change.item) !== change.prev) return "BLOCKED";
        this.top.set(change.item, change);
        this.done.get(clerk).push(stack.pop());
        return "OK";
    }
    price(item) {
        const change = this.top.get(item);
        return !change || change.price === 0 ? "NONE" : String(change.price);
    }
    who(item) {
        const change = this.top.get(item);
        return change ? String(change.clerk) : "NONE";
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
