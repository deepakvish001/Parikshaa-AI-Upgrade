const lines = require("fs").readFileSync(0, "utf8").trim().split("\n");

function makeButton(kg) {
    const name = this.name;
    return () => {
        const line = this.lift(kg).split(" ");
        line[0] = name;
        return line.join(" ");
    };
}

function lift(kg) {
    this.total += kg;
    this.sets += 1;
    return this.name + " " + this.total + " " + this.sets;
}

const [n, q] = lines[0].split(" ").map(Number);
const members = [];
for (let i = 1; i <= n; i++) {
    members.push({ name: lines[i], total: 0, sets: 0, lift: lift, makeButton: makeButton });
}
const buttons = [];
const out = [];
for (let i = n + 1; i <= n + q; i++) {
    const p = lines[i].split(" ");
    if (p[0] === "1") {
        buttons.push(members[Number(p[1]) - 1].makeButton(Number(p[2])));
        out.push("button " + buttons.length);
    } else if (p[0] === "2") {
        const press = buttons[Number(p[1]) - 1];
        if (p[2] === "bare") out.push(press());
        else {
            const screen = { name: "screen", total: 0, sets: 0, press: press };
            out.push(screen.press());
        }
    } else if (p[0] === "3") {
        members[Number(p[1]) - 1].name = p[2];
        out.push("renamed");
    } else {
        out.push(members[Number(p[1]) - 1].lift(Number(p[2])));
    }
}
console.log(out.join("\n"));
