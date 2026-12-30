class Ledger {
  constructor(limit, rate) {
    // TODO: the balances, the entries, the keys that are used up
  }

  pay(key, day, giver, taker, amount) {
    return "done";
  }

  refund(key, day, paid, amount) {
    return "done";
  }

  balance(name) {
    return 0;
  }

  page(name, day) {
    return { start: 0, lines: [] };
  }
}

// ---- The program around your class. ----
function main() {
  const input = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const ledger = new Ledger(...input[1].split(" ").map(Number));
  const names = new Set(["bank", "market"]);
  const out = [];
  for (const row of input.slice(2)) {
    const [kind, ...w] = row.split(" ");
    if (kind === "pay") {
      names.add(w[2]).add(w[3]);
      out.push(`${w[0]} ${ledger.pay(w[0], Number(w[1]), w[2], w[3], Number(w[4]))}`);
    } else if (kind === "refund") {
      out.push(`${w[0]} ${ledger.refund(w[0], Number(w[1]), w[2], Number(w[3]))}`);
    } else if (kind === "balance") {
      out.push(`${w[0]} ${ledger.balance(w[0])}`);
    } else if (kind === "page") {
      const { start, lines } = ledger.page(w[0], Number(w[1]));
      out.push([w[0], start, ...lines.map(({ key, change }) => `${key}:${change < 0 ? "" : "+"}${change}`)].join(" "));
    } else {
      out.push(`total ${[...names].reduce((sum, name) => sum + ledger.balance(name), 0)}`);
    }
  }

  console.log(out.join("\n"));
}

main();
