class Plan {
  cost(price) {
    throw new Error("write cost in your class");
  }
}

class Member {
  #plan;
  #since;
  #leaves = [];
  constructor(plan, since) {
    this.#plan = plan;
    this.#since = since;
  }
  cost(price) {
    return this.#plan.cost(price);
  }
  leaveOn(day) {
    return this.#leaves.find((x) => x.from <= day && day <= x.to);
  }
  eats(day) {
    return day >= this.#since && !this.leaveOn(day);
  }
  clashes(from, to) {
    return this.#leaves.some((x) => x.from <= to && from <= x.to);
  }
  addLeave(from, to) {
    this.#leaves.push({ from, to });
  }
  cutLeave(today, least) {
    const leave = this.leaveOn(today);
    this.#leaves = this.#leaves.filter((x) => x !== leave);
    if (today - leave.from >= least) this.addLeave(leave.from, today - 1);
  }
}

class Mess {
  #days;
  #least;
  #today = 1;
  #prices = new Map();
  #members = new Map();
  #menu = new Map();
  #votes = new Map();
  #served = [];
  constructor(days, least) {
    this.#days = days;
    this.#least = least;
  }
  #open(day) {
    return this.#today <= day && day <= this.#days;
  }
  addDish(dish, price) {
    if (this.#prices.has(dish)) return false;
    this.#prices.set(dish, price);
    return true;
  }
  setPrice(dish, price) {
    if (!this.#prices.has(dish)) return false;
    this.#prices.set(dish, price);
    return true;
  }
  join(student, plan) {
    if (this.#members.has(student)) return false;
    this.#members.set(student, new Member(plan, this.#today));
    return true;
  }
  setMenu(day, dish) {
    if (!this.#prices.has(dish) || !this.#open(day)) return false;
    this.#menu.set(day, dish);
    return true;
  }
  vote(student, day, dish) {
    if (!this.#members.has(student) || !this.#prices.has(dish) || !this.#open(day)) return false;
    if (!this.#votes.has(day)) this.#votes.set(day, new Map());
    this.#votes.get(day).set(student, dish);
    return true;
  }
  closeVote(day) {
    if (!this.#open(day)) return "-";
    const tally = new Map();
    for (const [who, dish] of this.#votes.get(day) ?? [])
      if (this.#members.get(who).eats(day)) tally.set(dish, (tally.get(dish) ?? 0) + 1);
    this.#votes.delete(day);
    let best = "-";
    let most = 0;
    for (const dish of this.#prices.keys()) {
      const got = tally.get(dish) ?? 0;
      if (got > most) [best, most] = [dish, got];
    }
    if (most > 0) this.#menu.set(day, best);
    return best;
  }
  applyLeave(student, from, to) {
    const member = this.#members.get(student);
    if (!member) return "unknown";
    if (from < this.#today || from > to || to > this.#days) return "days";
    if (to - from + 1 < this.#least) return "short";
    if (member.clashes(from, to)) return "clash";
    member.addLeave(from, to);
    return "ok";
  }
  comeBack(student) {
    const member = this.#members.get(student);
    if (!member || !member.leaveOn(this.#today)) return false;
    member.cutLeave(this.#today, this.#least);
    return true;
  }
  endDay() {
    if (this.#today > this.#days) return -1;
    const day = this.#today++;
    if (!this.#menu.has(day)) return 0;
    const dish = this.#menu.get(day);
    this.#served.push({ day, dish, price: this.#prices.get(dish) });
    return [...this.#members.values()].filter((m) => m.eats(day)).length;
  }
  #charges(member) {
    return this.#served.filter((s) => member.eats(s.day)).map((s) => ({ ...s, cost: member.cost(s.price) }));
  }
  sheet(student) {
    const member = this.#members.get(student);
    return member ? this.#charges(member).map((c) => `${c.day}:${c.dish}:${c.cost}`) : [];
  }
  bill(student) {
    const member = this.#members.get(student);
    return member ? this.#charges(member).reduce((sum, c) => sum + c.cost, 0) : -1;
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
