const out = [];

class Lights {
  constructor(hall) {
    this.hall = hall;
    this.now = 100;
  }
  level() {
    return this.now;
  }
  dim(level) {
    this.now = level;
    out.push(`${this.hall} lights ${level}`);
  }
}

class Machine {
  constructor(hall, name) {
    this.title = `${hall} ${name}`;
    this.running = false;
  }
  isOn() {
    return this.running;
  }
  on() {
    this.running = true;
    out.push(`${this.title} on`);
  }
  off() {
    this.running = false;
    out.push(`${this.title} off`);
  }
}

class Player {
  constructor(hall) {
    this.hall = hall;
  }
  play(film) {
    out.push(`${this.hall} play ${film}`);
  }
  stop() {
    out.push(`${this.hall} player stop`);
  }
}

class HomeTheatre {
  #lights;
  #machines;
  #player;
  #running = false;
  #oldLevel = 0;
  #switched = [];
  constructor(lights, projector, sound, player) {
    this.#lights = lights;
    this.#machines = [projector, sound];
    this.#player = player;
  }
  start(film) {
    if (this.#running) return false;
    this.#running = true;
    this.#oldLevel = this.#lights.level();
    this.#lights.dim(10);
    this.#switched = this.#machines.filter((machine) => !machine.isOn());
    for (const machine of this.#switched) machine.on();
    this.#player.play(film);
    return true;
  }
  stop() {
    if (!this.#running) return false;
    this.#running = false;
    this.#player.stop();
    while (this.#switched.length > 0) {
      const machine = this.#switched.pop();
      if (machine.isOn()) machine.off();
    }
    this.#lights.dim(this.#oldLevel);
    return true;
  }
}

// ---- The program around your classes. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const halls = new Map();
let hall = null;
for (const row of rows.slice(1)) {
  const [command, word] = row.trim().split(" ");
  if (command === "hall") {
    if (!halls.has(word)) {
      const lights = new Lights(word);
      const projector = new Machine(word, "projector");
      const sound = new Machine(word, "sound");
      const theatre = new HomeTheatre(lights, projector, sound, new Player(word));
      halls.set(word, { lights, projector, sound, theatre });
    }
    hall = halls.get(word);
  } else if (command === "start") {
    const ok = hall.theatre.start(word);
    out.push(ok ? "started" : "refused");
  } else if (command === "stop") {
    const ok = hall.theatre.stop();
    out.push(ok ? "stopped" : "refused");
  } else if (command === "lights") hall.lights.now = Number(word);
  else hall[command].running = !hall[command].running;
}
console.log(out.join("\n"));
