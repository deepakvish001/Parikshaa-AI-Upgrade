const PayResult = Object.freeze({ PAID: "PAID", TRY_LATER: "TRY_LATER", REFUSED: "REFUSED" });

class PaymentGate {
  pay(bill, amount) {
    throw new Error("write pay in your class");
  }
}

class SwiftPay {
  charge(ref, paise) {
    throw new Error("the company writes this");
  }
}

class BankPost {
  post(rupees, ref) {
    throw new Error("the company writes this");
  }
}

class SwiftPayGate extends PaymentGate {
  #api;
  constructor(api) {
    super();
    this.#api = api;
  }
  pay(bill, amount) {
    const code = this.#api.charge(bill, amount * 100);
    if (code === 0) return PayResult.PAID;
    return code === 91 || code === 96 ? PayResult.TRY_LATER : PayResult.REFUSED;
  }
}

class BankPostGate extends PaymentGate {
  #api;
  constructor(api) {
    super();
    this.#api = api;
  }
  pay(bill, amount) {
    const word = this.#api.post(amount, bill);
    if (word === "done") return PayResult.PAID;
    return word === "busy" || word === "offline" ? PayResult.TRY_LATER : PayResult.REFUSED;
  }
}

class Billing {
  #gate;
  #paid = new Set();
  #collected = 0;
  constructor(gate) {
    this.#gate = gate;
  }
  charge(bill, amount) {
    if (this.#paid.has(bill)) return "already";
    for (let turn = 0; turn < 3; turn++) {
      const result = this.#gate.pay(bill, amount);
      if (result === PayResult.PAID) {
        this.#paid.add(bill);
        this.#collected += amount;
        return "paid";
      }
      if (result === PayResult.REFUSED) return "refused";
    }
    return "later";
  }
  collected() {
    return this.#collected;
  }
}

// ---- The program around your classes. ----
const out = [];
let answers = [];
const answer = (usual) => (answers.length ? answers.shift() : usual);

class SwiftLine extends SwiftPay {
  charge(ref, paise) {
    const code = Number(answer("0"));
    out.push(`swift ${ref} ${paise}: ${code}`);
    return code;
  }
}

class BankLine extends BankPost {
  post(rupees, ref) {
    const word = answer("done");
    out.push(`bank ${rupees} ${ref}: ${word}`);
    return word;
  }
}

class CashDesk extends PaymentGate {
  pay(bill, amount) {
    const word = answer("paid");
    out.push(`cash ${bill} ${amount}: ${word}`);
    return word === "paid" ? PayResult.PAID : word === "later" ? PayResult.TRY_LATER : PayResult.REFUSED;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
let billing = null;
for (const row of rows.slice(1)) {
  const [name, ...a] = row.trim().split(" ");
  if (name === "use") {
    answers = [];
    if (a[0] === "swift") billing = new Billing(new SwiftPayGate(new SwiftLine()));
    else if (a[0] === "bank") billing = new Billing(new BankPostGate(new BankLine()));
    else billing = new Billing(new CashDesk());
  } else if (name === "next") answers.push(...a.slice(1));
  else if (name === "charge") {
    const word = billing.charge(a[0], Number(a[1]));
    out.push(word);
  } else out.push(billing.collected());
}
console.log(out.join("\n"));
