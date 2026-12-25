const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// open, pay, close and bal return the balance to print, or a negative code:
// -1 UNKNOWN, -2 EXISTS, -3 LOW. open returns 0 when it works.
class WalletBook {
  // add the data you need

  open(id, x) {
    // TODO: your code here
    return 0;
  }

  pay(id, x) {
    // TODO: your code here
    return 0;
  }

  close(id) {
    // TODO: your code here
    return 0;
  }

  bal(id) {
    // TODO: your code here
    return 0;
  }

  // returns the number of open wallets
  bonus(v) {
    // TODO: your code here
    return 0;
  }

  // returns [wallets raised, money added]
  floor(f) {
    // TODO: your code here
    return [0, 0];
  }

  total() {
    // TODO: your code here
    return 0;
  }
}

const book = new WalletBook();
const errors = { "-1": "UNKNOWN", "-2": "EXISTS", "-3": "LOW" };
const out = [];
let p = 2;
for (let id = 1; id <= Number(data[0]); id++) book.open(id, Number(data[p++])); // already open
for (let i = 0; i < Number(data[1]); i++) {
  const op = data[p++];
  if (op === "TOTAL") {
    out.push(String(book.total()));
    continue;
  }
  const a = Number(data[p++]);
  if (op === "BONUS") out.push(String(book.bonus(a)));
  else if (op === "FLOOR") out.push(book.floor(a).join(" "));
  else if (op === "OPEN") {
    const r = book.open(a, Number(data[p++]));
    out.push(r === 0 ? "OK" : errors[r]);
  } else {
    let r;
    if (op === "PAY") r = book.pay(a, Number(data[p++]));
    else if (op === "CLOSE") r = book.close(a);
    else r = book.bal(a);
    out.push(r < 0 ? errors[r] : String(r));
  }
}
console.log(out.join("\n"));
