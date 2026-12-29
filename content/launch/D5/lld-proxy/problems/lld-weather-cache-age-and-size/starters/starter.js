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
  constructor(real, clock, maxAge, maxSize) {
    super(); // TODO
  }

  report(city) {
    return "";
  }

  forget(city) {
    return false;
  }

  cities() {
    return [];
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
