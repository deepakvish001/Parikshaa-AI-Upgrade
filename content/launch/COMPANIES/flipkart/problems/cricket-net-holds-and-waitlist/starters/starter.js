// TODO: your helpers here

class Academy {
    constructor(c, h) {
        // TODO: your state here
    }


    book(t, x, pr) {
        return "";
    }

    pay(t, x) {
        return "";
    }

    cancel(t, x) {
        return "";
    }

    status(t, x) {
        return "";
    }

    report(t) {
        return "";
    }
}

function main() {
    const lines = require("fs").readFileSync(0, "utf8").split("\n");
    const [c, h, q] = lines[0].trim().split(/\s+/).map(Number);
    const academy = new Academy(c, h);
    const out = [];
    for (let i = 1; i <= q; i++) {
        const [cmd, ...rest] = lines[i].trim().split(/\s+/);
        out.push(academy[cmd.toLowerCase()](...rest.map(Number)));
    }
    console.log(out.join("\n"));
}

main();
