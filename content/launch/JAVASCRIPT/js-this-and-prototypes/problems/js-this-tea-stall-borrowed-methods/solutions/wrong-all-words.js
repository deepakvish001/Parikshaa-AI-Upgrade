const lines = require("fs").readFileSync(0, "utf8").trim().split("\n");

function borrow(owner, method, stall, args) {
    return owner[method].apply(stall, args);
}

function slipText(slip) {
    return Object.keys(slip).filter((key) => key !== "length").map((key) => slip[key]).join("+");
}

const head = {
    name: "head",
    cups: 0,
    money: 0,
    sell(cups, price) {
        this.cups += cups;
        this.money += cups * price;
        return this.money;
    },
    refund(amount) {
        this.money -= amount;
        return this.money;
    },
    board() {
        return this.name + " " + this.cups + " " + this.money;
    },
};
const [n, q] = lines[0].split(" ").map(Number);
const stalls = [head];
for (let i = 1; i <= n; i++) stalls.push(Object.seal({ name: lines[i], cups: 0, money: 0 }));
const out = [];
for (let i = n + 1; i <= n + q; i++) {
    const p = lines[i].split(" ");
    if (p[0] === "1") out.push(borrow(head, "sell", stalls[Number(p[1])], [Number(p[2]), Number(p[3])]));
    else if (p[0] === "2") out.push(borrow(head, "refund", stalls[Number(p[1])], [Number(p[2])]));
    else if (p[0] === "3") out.push(borrow(head, "board", stalls[Number(p[1])], []));
    else {
        const slip = { length: Number(p[1]) };
        for (let k = 0; k < Number(p[2]); k++) slip[k] = p[3 + k];
        out.push("chai " + (slipText(slip) || "plain"));
    }
}
console.log(out.join("\n"));
