class Plan {
  constructor(name, monthlyFee) {} // TODO
  monthlyFee() {
    return 0;
  }

  setMonthlyFee(fee) {}
  price(months) {
    return 0;
  }

  describe(months) {
    return "";
  }
}

class StudentPlan extends Plan {}

class YearlyPlan extends Plan {}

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
