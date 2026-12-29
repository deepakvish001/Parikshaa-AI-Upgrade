const out = [];

class Gates {
  constructor(school) {
    this.school = school;
    this.opened = false;
  }

  isOpen() {
    return this.opened;
  }

  open() {
    this.opened = true;
    out.push(`${this.school} gates open`);
  }
}

class Lights {
  constructor(school) {
    this.school = school;
    this.lit = new Set();
  }

  isOn(room) {
    return this.lit.has(room);
  }

  on(room) {
    this.lit.add(room);
    out.push(`${this.school} light ${room}`);
  }
}

class Bell {
  constructor(school) {
    this.school = school;
  }

  ring(times) {
    out.push(`${this.school} bell ${times}`);
  }
}

class SchoolMorning {
  constructor(gates, lights, bell, rooms) {} // TODO
  start() {
    return 0;
  }
}

// ---- The program around your classes. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const schools = new Map();
for (const row of rows.slice(1)) {
  const [command, name, number] = row.trim().split(" ");
  if (command === "school") {
    const gates = new Gates(name);
    const lights = new Lights(name);
    schools.set(name, { gates, lights, morning: new SchoolMorning(gates, lights, new Bell(name), Number(number)) });
    continue;
  }

  const { gates, lights, morning } = schools.get(name);
  if (command === "start") {
    const lit = morning.start();
    out.push(`${name} lit ${lit}`);
  } else if (command === "guard") gates.opened = true;
  else if (command === "hand") {
    if (!lights.lit.delete(Number(number))) lights.lit.add(Number(number));
  } else {
    gates.opened = false;
    lights.lit.clear();
  }
}

console.log(out.join("\n"));
