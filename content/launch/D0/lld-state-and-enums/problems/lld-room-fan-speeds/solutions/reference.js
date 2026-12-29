const Speed = Object.freeze({ OFF: "OFF", LOW: "LOW", MEDIUM: "MEDIUM", HIGH: "HIGH" });

class Fan {
  static #order = Object.values(Speed);
  #speed = Speed.OFF;

  speed() {
    return this.#speed;
  }
  next() {
    if (this.#speed === Speed.HIGH) return false;
    this.#step(1);
    return true;
  }
  previous() {
    if (this.#speed === Speed.OFF || this.#speed === Speed.LOW) return false;
    this.#step(-1);
    return true;
  }
  off() {
    if (this.#speed === Speed.OFF) return false;
    this.#speed = Speed.OFF;
    return true;
  }
  #step(by) {
    this.#speed = Fan.#order[Fan.#order.indexOf(this.#speed) + by];
  }
}

// ---- The program around your class. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const fans = new Map();
for (const row of rows.slice(1)) {
  const [command, word] = row.trim().split(" ");
  const fan = fans.get(word);
  if (command === "new") fans.set(word, new Fan());
  else if (command === "count") out.push([...fans.values()].filter((f) => f.speed() === Speed[word]).length);
  else if (command === "speed") out.push(fan.speed());
  else out.push((command === "next" ? fan.next() : command === "previous" ? fan.previous() : fan.off()) ? "yes" : "no");
}
console.log(out.join("\n"));
