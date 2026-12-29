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
  #power;
  #memory;
  #disk;
  #cpu;
  #need;
  #running = false;
  constructor(power, memory, disk, cpu, need) {
    this.#power = power;
    this.#memory = memory;
    this.#disk = disk;
    this.#cpu = cpu;
    this.#need = need;
  }
  boot() {
    if (this.#running) return "already";
    if (!this.#power.turnOn()) return "no-power";
    const word = this.#startParts();
    this.#running = word === "ready";
    if (!this.#running) this.#power.turnOff();
    return word;
  }
  #startParts() {
    const mb = this.#memory.check();
    if (mb < this.#need) return "no-memory";
    const system = this.#disk.read(0) || this.#disk.read(1);
    if (!system) return "no-disk";
    return this.#cpu.run(system, mb) ? "ready" : "no-run";
  }
  shutDown() {
    if (!this.#running) return false;
    this.#running = false;
    this.#cpu.halt();
    this.#power.turnOff();
    return true;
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
