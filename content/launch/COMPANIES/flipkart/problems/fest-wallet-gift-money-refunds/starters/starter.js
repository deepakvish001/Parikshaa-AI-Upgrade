class Wallet {
    constructor() {
        // TODO: your state here
    }

    open(u) {
        return "";
    }

    add(u, a) {
        return "";
    }

    gift(u, a) {
        return "";
    }

    pay(p, u, a) {
        return "";
    }

    refund(p, a) {
        return "";
    }

    send(u, v, a) {
        return "";
    }

    balance(u) {
        return "";
    }
}

function main() {
    const lines = require("fs").readFileSync(0, "utf8").split("\n");
    const wallet = new Wallet();
    const out = [];
    for (let i = 1; i <= Number(lines[0]); i++) {
        const [cmd, ...rest] = lines[i].trim().split(/\s+/);
        out.push(wallet[cmd.toLowerCase()](...rest.map(Number)));
    }
    console.log(out.join("\n"));
}

main();
