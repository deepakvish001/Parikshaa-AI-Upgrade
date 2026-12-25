const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class Ledger {
  constructor(n) {
  }

  cash(a, x) {
    // TODO: your code here
    return "";
  }

  send(a, b, x) {
    // TODO: your code here
    return "";
  }

  reverse(id) {
    // TODO: your code here
    return "";
  }

  mark(name) {
    // TODO: your code here
    return "";
  }

  back(name) {
    // TODO: your code here
    return "";
  }

  drop(name) {
    // TODO: your code here
    return "";
  }

  balance(a) {
    // TODO: your code here
    return "";
  }

  rich() {
    // TODO: your code here
    return "";
  }
}

let at = 0;
const next = () => data[at++];
const num = () => Number(data[at++]);
const n = num();
let q = num();
const ledger = new Ledger(n);
const out = [];
while (q-- > 0) {
  const command = next();
  if (command === "CASH") {
    const a = num();
    out.push(ledger.cash(a, num()));
  } else if (command === "SEND") {
    const a = num();
    const b = num();
    out.push(ledger.send(a, b, num()));
  } else if (command === "REVERSE") out.push(ledger.reverse(num()));
  else if (command === "MARK") out.push(ledger.mark(next()));
  else if (command === "BACK") out.push(ledger.back(next()));
  else if (command === "DROP") out.push(ledger.drop(next()));
  else if (command === "BALANCE") out.push(ledger.balance(num()));
  else out.push(ledger.rich());
}
console.log(out.join("\n"));
