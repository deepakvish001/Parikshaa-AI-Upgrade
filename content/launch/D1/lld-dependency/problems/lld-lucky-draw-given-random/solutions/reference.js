class RandomSource {
  next(limit) {
    throw new Error("write next in your class");
  }
}

class SeededSource extends RandomSource {
  #number;
  constructor(seed) {
    super();
    this.#number = seed;
  }
  next(limit) {
    this.#number = (this.#number * 75 + 74) % 65537;
    return this.#number % limit;
  }
}

class LuckyDraw {
  #source;
  #box = new Map();
  #winners = [];
  constructor(source) {
    this.#source = source;
  }
  enter(name, coupons) {
    if (this.#winners.includes(name)) return 0;
    const now = (this.#box.get(name) ?? 0) + coupons;
    this.#box.set(name, now);
    return now;
  }
  draw() {
    if (this.#box.size === 0) return "-";
    let all = 0;
    for (const coupons of this.#box.values()) all += coupons;
    let place = this.#source.next(all);
    let winner;
    for (const [name, coupons] of this.#box) {
      winner = name;
      if (place < coupons) break;
      place -= coupons;
    }
    this.#box.delete(winner);
    this.#winners.push(winner);
    return winner;
  }
  winners() {
    return [...this.#winners];
  }
}

// ---- The program around your classes. ----
class FixedSource extends RandomSource {
  constructor(numbers) {
    super();
    this.numbers = numbers;
    this.at = 0;
  }
  next(limit) {
    return this.numbers[this.at++ % 3] % limit;
  }
}

class NotedSource extends RandomSource {
  constructor(inner) {
    super();
    this.inner = inner;
    this.asked = [];
  }
  next(limit) {
    this.asked.push(limit);
    return this.inner.next(limit);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
let source = new NotedSource(new SeededSource(1));
let box = new LuckyDraw(source);
for (const row of rows.slice(1)) {
  const [name, ...a] = row.trim().split(" ");
  if (name === "seeded" || name === "fixed") {
    const numbers = a.map(Number);
    source = new NotedSource(name === "seeded" ? new SeededSource(numbers[0]) : new FixedSource(numbers));
    box = new LuckyDraw(source);
  } else if (name === "enter") out.push(box.enter(a[0], Number(a[1])));
  else if (name === "draw") out.push(box.draw());
  else if (name === "winners") {
    const got = box.winners();
    out.push(got.join(" ") || "-");
    got.length = 0;
  } else out.push(source.asked.join(" ") || "-");
}
console.log(out.join("\n"));
