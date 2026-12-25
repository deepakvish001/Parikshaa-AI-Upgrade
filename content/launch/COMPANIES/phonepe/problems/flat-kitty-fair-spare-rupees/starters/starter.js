const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class Kitty {
  constructor() {
  }

  add(name) {
    // TODO: your code here
    return "";
  }

  bill(payer, amount, people) {
    // TODO: your code here
    return "";
  }

  cancel(id) {
    // TODO: your code here
    return "";
  }

  pay(a, b, x) {
    // TODO: your code here
    return "";
  }

  balanceOf(name) {
    // TODO: your code here
    return "";
  }

  top() {
    // TODO: your code here
    return "";
  }
}

let at = 0;
const next = () => data[at++];
const kitty = new Kitty();
const out = [];
for (let q = Number(next()); q > 0; q--) {
  const command = next();
  if (command === "ADD") out.push(kitty.add(next()));
  else if (command === "BILL") {
    const payer = next();
    const amount = Number(next());
    const k = Number(next());
    out.push(kitty.bill(payer, amount, Array.from({ length: k }, next)));
  } else if (command === "CANCEL") out.push(kitty.cancel(Number(next())));
  else if (command === "PAY") {
    const a = next();
    const b = next();
    out.push(kitty.pay(a, b, Number(next())));
  } else if (command === "BALANCE") out.push(kitty.balanceOf(next()));
  else out.push(kitty.top());
}
console.log(out.join("\n"));
