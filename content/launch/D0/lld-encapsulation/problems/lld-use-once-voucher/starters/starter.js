class Voucher {
  constructor(code, worth) {} // TODO
  redeem(attempt) {
    return 0;
  }

  state() {
    return "";
  }

  label() {
    return "";
  }

  sameCode(other) {
    return false;
  }
}

// ---- The program around your classes. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const vouchers = new Map();
for (const row of rows.slice(1)) {
  const [name, who, a, b] = row.trim().split(" ");
  if (name === "make") {
    vouchers.set(who, new Voucher(a, Number(b)));
    continue;
  }

  const voucher = vouchers.get(who);
  if (name === "redeem") out.push(voucher.redeem(a));
  else if (name === "same") out.push(voucher.sameCode(vouchers.get(a)) ? "yes" : "no");
  else out.push(name === "state" ? voucher.state() : voucher.label());
}

console.log(out.join("\n"));
