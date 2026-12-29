class RandomSource {
  next(limit) {
    throw new Error("write next in your class");
  }
}

class SeededSource extends RandomSource {
  constructor(seed) {
    super(); // TODO
  }

  next(limit) {
    return 0;
  }
}

class LuckyDraw {
  constructor(source) {}
  enter(name, coupons) {
    return 0;
  }

  draw() {
    return "";
  }

  winners() {
    return [];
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
