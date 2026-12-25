class Wallet {
    constructor() {
        this.money = new Map();
        this.paid = new Map();
    }

    open(u) {
        if (this.money.has(u)) return "ERR USER_EXISTS";
        this.money.set(u, { cash: 0, gift: 0 });
        return "OK";
    }

    add(u, a) {
        const have = this.money.get(u);
        if (!have) return "ERR NO_USER";
        have.cash += a;
        return "OK";
    }

    gift(u, a) {
        const have = this.money.get(u);
        if (!have) return "ERR NO_USER";
        have.gift += a;
        return "OK";
    }

    pay(p, u, a) {
        if (this.paid.has(p)) return "ERR PAYMENT_EXISTS";
        const have = this.money.get(u);
        if (!have) return "ERR NO_USER";
        if (have.cash + have.gift < a) return "ERR LOW_BALANCE";
        const g = Math.min(a, have.gift);
        const c = a - g;
        have.cash -= c;
        have.gift -= g;
        this.paid.set(p, { user: u, cash: c, gift: g });
        return `OK ${g} ${c}`;
    }

    refund(p, a) {
        const row = this.paid.get(p);
        if (!row) return "ERR NO_PAYMENT";
        if (a > row.cash + row.gift) return "ERR TOO_MUCH";
        const c = Math.min(a, row.cash);
        const g = a - c;
        row.cash -= c;
        row.gift -= g;
        const have = this.money.get(row.user);
        have.cash += c;
        have.gift += g;
        return `OK ${g} ${c}`;
    }

    send(u, v, a) {
        const from = this.money.get(u);
        const to = this.money.get(v);
        if (!from || !to) return "ERR NO_USER";
        if (u === v) return "ERR SAME_USER";
        if (from.cash < a) return "ERR LOW_BALANCE";
        from.cash -= a;
        to.cash += a;
        return "OK";
    }

    balance(u) {
        const have = this.money.get(u);
        return have ? `${have.cash} ${have.gift}` : "ERR NO_USER";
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
