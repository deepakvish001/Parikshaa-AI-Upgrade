/** The design to rent as { doors, hold, slots }, or null when no design holds every need. */
function plan(need) {
  let minutes = 0; // in which somebody can pay
  for (let m = need.form_min; m < need.by; m++) if (!bankDown(need, m)) minutes++;
  const entries = need.goal + Math.floor((need.goal - 1) / (need.quit_every - 1)); // so many must come in for goal payers
  if (minutes === 0 || entries > need.crowd) return null;
  const fewestDoors = Math.ceil(entries / ((need.by - need.form_min) * need.per_door));
  const fewestSlots = Math.ceil(need.goal / (minutes * need.per_slot));
  for (let doors = fewestDoors; doors <= 40; doors++) {
    for (let slots = fewestSlots; slots <= 40; slots++) {
      if (doors * need.door_price + slots * need.slot_price > need.budget) break;
      for (let hold = need.form_min + 1; hold <= 20; hold++) {
        const design = { doors, hold, slots };
        if (report(need, design).every(([, ok]) => ok)) return design;
      }
    }
  }
  return null;
}

// ---- The simulator. The judge runs your design in the same one. ----
function bankDown({ down: [a, b] }, minute) {
  return a <= minute && minute < a + b;
}

/** The sale minute by minute. A group is all the people let in during one minute. */
function simulate(need, { doors, hold, slots }) {
  let [waiting, free, entered, sold, late] = [need.crowd, need.seats, 0, 0, 0];
  const payers = []; // of each group, those who still hold a seat
  const quitters = [];
  for (let minute = 0; minute < need.by; minute++) {
    const old = minute - hold;
    if (old >= 0) { // 1. holds end
      free += payers[old] + quitters[old];
      late += payers[old];
      payers[old] = quitters[old] = 0;
    }
    const group = Math.min(doors * need.per_door, waiting, free); // 2. doors
    waiting -= group;
    free -= group;
    const quitting = Math.floor((entered + group) / need.quit_every) - Math.floor(entered / need.quit_every);
    entered += group;
    payers.push(group - quitting);
    quitters.push(quitting);
    let canPay = bankDown(need, minute) ? 0 : slots * need.per_slot;
    for (let g = Math.max(0, old + 1); g <= minute - need.form_min; g++) { // 3. and 4. the line, oldest group first
      const paid = Math.min(canPay, payers[g]);
      payers[g] -= paid;
      canPay -= paid;
      sold += paid;
    }
  }
  return { sold, late, cost: doors * need.door_price + slots * need.slot_price };
}

/** Each need with true when this design holds it. */
function report(need, design) {
  const limits = { doors: [1, 40], hold: [1, 20], slots: [1, 40] };
  const inside = ([name, [low, high]]) => Number.isInteger(design[name]) && low <= design[name] && design[name] <= high;
  const isDesign = Object.keys(design).length === Object.keys(limits).length && Object.entries(limits).every(inside);
  if (!isDesign) return [["design", false]];
  const m = simulate(need, design);
  return [
    ["sold", m.sold >= need.goal],
    ["late", m.late <= need.late_max],
    ["cost", m.cost <= need.budget],
  ];
}

// An exact fraction: new Frac(1, 3).plus(x).atMost(y). Nothing is rounded; a plain whole number may stand for a fraction.
class Frac {
  constructor(top, bottom = 1) {
    let [a, b] = [BigInt(top), BigInt(bottom)];
    if (b < 0n) [a, b] = [-a, -b];
    let [x, y] = [a < 0n ? -a : a, b];
    while (y !== 0n) [x, y] = [y, x % y];
    this.top = a / x;
    this.bottom = b / x;
  }
  static of(n) { return n instanceof Frac ? n : new Frac(n); }
  plus(n) { const o = Frac.of(n); return new Frac(this.top * o.bottom + o.top * this.bottom, this.bottom * o.bottom); }
  minus(n) { const o = Frac.of(n); return new Frac(this.top * o.bottom - o.top * this.bottom, this.bottom * o.bottom); }
  times(n) { const o = Frac.of(n); return new Frac(this.top * o.top, this.bottom * o.bottom); }
  over(n) { const o = Frac.of(n); return new Frac(this.top * o.bottom, this.bottom * o.top); }
  below(n) { const o = Frac.of(n); return this.top * o.bottom < o.top * this.bottom; }
  atMost(n) { return !Frac.of(n).below(this); }
  /** The next whole number up, or this one. */
  up() { return Number(this.top / this.bottom + (this.top > 0n && this.top % this.bottom !== 0n ? 1n : 0n)); }
}

const [, ...cases] = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
for (const line of cases) {
  const need = JSON.parse(line);
  const design = plan(need);
  console.log(JSON.stringify(design));
  console.log(design === null ? "no design" : report(need, design).map(([name, ok]) => `${name}:${ok ? "ok" : "fail"}`).join(" "));
}
