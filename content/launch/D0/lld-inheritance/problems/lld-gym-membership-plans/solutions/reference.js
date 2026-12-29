class Plan {
  #name;
  #fee;
  constructor(name, monthlyFee) {
    this.#name = name;
    this.#fee = monthlyFee;
  }
  monthlyFee() {
    return this.#fee;
  }
  setMonthlyFee(fee) {
    this.#fee = fee;
  }
  price(months) {
    return this.#fee * months;
  }
  describe(months) {
    return `${this.#name} ${months} ${this.price(months)}`;
  }
}

class StudentPlan extends Plan {
  price(months) {
    return Math.floor(this.monthlyFee() / 2) * months;
  }
}

class YearlyPlan extends Plan {
  price(months) {
    return this.monthlyFee() * (months - Math.floor(months / 12) * 2);
  }
}

// ---- The program around your classes. ----
class TrialPlan extends Plan {
  price(months) {
    return this.monthlyFee() * (months - 1);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const kinds = { plain: Plan, student: StudentPlan, yearly: YearlyPlan, trial: TrialPlan };
const plans = new Map();
const out = [];
for (const row of rows.slice(1)) {
  const [word, name, number] = row.trim().split(" ");
  const n = Number(number);
  if (kinds[word]) plans.set(name, new kinds[word](name, n));
  else if (word === "setfee") plans.get(name).setMonthlyFee(n);
  else if (word === "fee") out.push(plans.get(name).monthlyFee());
  else if (word === "price") out.push(plans.get(name).price(n));
  else out.push(plans.get(name).describe(n));
}
console.log(out.join("\n"));
