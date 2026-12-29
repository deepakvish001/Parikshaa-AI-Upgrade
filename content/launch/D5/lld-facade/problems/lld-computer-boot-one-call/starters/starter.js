const out = [];

class Power {
  constructor(pc) {
    this.pc = pc;
    this.works = true;
  }

  turnOn() {
    out.push(`${this.pc} power on`);
    return this.works;
  }

  turnOff() {
    out.push(`${this.pc} power off`);
  }
}

class Memory {
  constructor(pc) {
    this.pc = pc;
    this.good = 512;
  }

  check() {
    out.push(`${this.pc} memory check`);
    return this.good;
  }
}

class Disk {
  constructor(pc) {
    this.pc = pc;
    this.sectors = ["", ""];
  }

  read(sector) {
    out.push(`${this.pc} disk read ${sector}`);
    return this.sectors[sector];
  }
}

class Cpu {
  constructor(pc) {
    this.pc = pc;
    this.works = true;
  }

  run(system, mb) {
    out.push(`${this.pc} cpu run ${system} ${mb}`);
    return this.works;
  }

  halt() {
    out.push(`${this.pc} cpu halt`);
  }
}

class Computer {
  constructor(power, memory, disk, cpu, need) {} // TODO
  boot() {
    return "";
  }

  shutDown() {
    return false;
  }
}

// ---- The program around your classes. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const desks = new Map();
let at = null;
for (const row of rows.slice(1)) {
  const [command, a, b] = row.trim().split(" ");
  if (command === "pc") {
    const [power, memory, disk, cpu] = [new Power(a), new Memory(a), new Disk(a), new Cpu(a)];
    at = { power, memory, disk, cpu, computer: new Computer(power, memory, disk, cpu, Number(b)) };
    desks.set(a, at);
  } else if (command === "use") at = desks.get(a);
  else if (command === "power" || command === "cpu") at[command].works = a === "1";
  else if (command === "memory") at.memory.good = Number(a);
  else if (command === "disk") at.disk.sectors[Number(a)] = b;
  else if (command === "wipe") at.disk.sectors[Number(a)] = "";
  else {
    const word = command === "boot" ? at.computer.boot() : at.computer.shutDown() ? "off" : "refused";
    out.push(word);
  }
}

console.log(out.join("\n"));
