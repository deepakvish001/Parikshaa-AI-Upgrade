class Plan {
  cost(price) {
    throw new Error("write cost in your class");
  }
}

class Mess {
  constructor(days, least) {} // TODO
  addDish(dish, price) {
    return false;
  }

  setPrice(dish, price) {
    return false;
  }

  join(student, plan) {
    return false;
  }

  setMenu(day, dish) {
    return false;
  }

  vote(student, day, dish) {
    return false;
  }

  closeVote(day) {
    return "";
  }

  applyLeave(student, from, to) {
    return "";
  }

  comeBack(student) {
    return false;
  }

  endDay() {
    return 0;
  }

  sheet(student) {
    return [];
  }

  bill(student) {
    return 0;
  }
}

// ---- The program around your classes. ----
class FullPlan extends Plan {
  cost(price) {
    return price;
  }
}

class LessPlan extends Plan {
  constructor(percent) {
    super();
    this.percent = percent;
  }

  cost(price) {
    return price - Math.floor((price * this.percent) / 100);
  }
}

class CapPlan extends Plan {
  constructor(rupees) {
    super();
    this.rupees = rupees;
  }

  cost(price) {
    return Math.min(price, this.rupees);
  }
}

const plans = { full: FullPlan, less: LessPlan, cap: CapPlan };
const lines = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
let mess = null;
for (const row of lines.slice(1)) {
  const [name, a, b, c] = row.trim().split(" ");
  let r;
  if (name === "mess") {
    mess = new Mess(Number(a), Number(b));
    continue;
  }

  if (name === "dish") r = mess.addDish(a, Number(b));
  else if (name === "price") r = mess.setPrice(a, Number(b));
  else if (name === "join") r = mess.join(a, new plans[b](Number(c)));
  else if (name === "menu") r = mess.setMenu(Number(a), b);
  else if (name === "vote") r = mess.vote(a, Number(b), c);
  else if (name === "close") r = mess.closeVote(Number(a));
  else if (name === "leave") r = mess.applyLeave(a, Number(b), Number(c));
  else if (name === "back") r = mess.comeBack(a);
  else if (name === "night") r = mess.endDay();
  else if (name === "bill") r = mess.bill(a);
  else {
    const rows = mess.sheet(a);
    r = rows.join(" ") || "-";
    rows.length = 0;
  }

  out.push(typeof r === "boolean" ? (r ? "yes" : "no") : r);
}

console.log(out.join("\n"));
