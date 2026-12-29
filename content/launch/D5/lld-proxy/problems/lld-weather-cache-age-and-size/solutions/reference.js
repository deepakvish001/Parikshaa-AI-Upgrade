class Weather {
  report(city) {
    throw new Error("write report in your class");
  }
}

class Clock {
  now() {
    throw new Error("write now in your class");
  }
}

class CachedWeather extends Weather {
  #real;
  #clock;
  #maxAge;
  #maxSize;
  #kept = new Map(); // city -> { answer, at }, oldest last call first
  constructor(real, clock, maxAge, maxSize) {
    super();
    this.#real = real;
    this.#clock = clock;
    this.#maxAge = maxAge;
    this.#maxSize = maxSize;
  }
  report(city) {
    const now = this.#clock.now();
    const old = this.#kept.get(city);
    if (old) {
      this.#keep(city, old);
      if (now - old.at <= this.#maxAge) return old.answer;
    }
    const answer = this.#real.report(city);
    if (answer === "down") return old ? old.answer : "down";
    if (!old && this.#kept.size >= this.#maxSize) this.#makeRoom(now);
    this.#keep(city, { answer, at: now });
    return answer;
  }
  #keep(city, entry) {
    this.#kept.delete(city);
    this.#kept.set(city, entry);
  }
  #makeRoom(now) {
    const all = [...this.#kept.keys()];
    const tooOld = all.filter((city) => now - this.#kept.get(city).at > this.#maxAge);
    for (const city of tooOld.length ? tooOld : all.slice(0, 1)) this.#kept.delete(city);
  }
  forget(city) {
    return this.#kept.delete(city);
  }
  cities() {
    return [...this.#kept.keys()];
  }
}

// ---- The program around your classes. ----
class Minutes extends Clock {
  minute = 0;
  now() {
    return this.minute;
  }
}

class Station extends Weather {
  works = true;
  degrees = new Map();
  log = [];
  report(city) {
    this.log.push(city);
    return this.works ? `${city}:${this.degrees.get(city) ?? 0}` : "down";
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const clock = new Minutes();
const station = new Station();
const caches = new Map();
for (const row of rows.slice(1)) {
  const [cmd, a, b, c] = row.trim().split(" ");
  if (cmd === "cache") caches.set(a, new CachedWeather(station, clock, Number(b), Number(c)));
  else if (cmd === "ask") out.push(caches.get(a).report(b));
  else if (cmd === "forget") out.push(caches.get(a).forget(b) ? "yes" : "no");
  else if (cmd === "cities") out.push(caches.get(a).cities().join(" ") || "-");
  else if (cmd === "temp") station.degrees.set(a, Number(b));
  else if (cmd === "tick") clock.minute += Number(a);
  else if (cmd === "log") {
    out.push(station.log.join(" ") || "-");
    station.log = [];
  } else station.works = cmd === "up";
}
console.log(out.join("\n"));
