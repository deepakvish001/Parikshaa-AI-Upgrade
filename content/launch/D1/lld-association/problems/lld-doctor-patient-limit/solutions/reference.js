class Doctor {
  #name;
  #limit;
  #patients = [];
  constructor(name, limit) {
    this.#name = name;
    this.#limit = limit;
  }
  name() {
    return this.#name;
  }
  patients() {
    return [...this.#patients];
  }
  accept(patient) {
    if (patient.doctor() === this) return "same";
    if (this.#patients.length >= this.#limit) return "full";
    patient.leave();
    this.#patients.push(patient);
    patient.setDoctor(this);
    return "ok";
  }
  release(patient) {
    if (patient.doctor() !== this) return false;
    this.#patients.splice(this.#patients.indexOf(patient), 1);
    patient.setDoctor(null);
    return true;
  }
  handOver(other) {
    return this.patients().filter((p) => other.accept(p) === "ok").length;
  }
}

class Patient {
  #name;
  #doctor = null;
  constructor(name) {
    this.#name = name;
  }
  name() {
    return this.#name;
  }
  doctor() {
    return this.#doctor;
  }
  moveTo(doctor) {
    return doctor.accept(this);
  }
  leave() {
    return this.#doctor !== null && this.#doctor.release(this);
  }
  // only for Doctor
  setDoctor(doctor) {
    this.#doctor = doctor;
  }
}

// ---- The program around your classes. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const doctors = new Map();
const patients = new Map();
const patient = (name) => patients.get(name) || patients.set(name, new Patient(name)).get(name);
const doctor = (name) => doctors.get(name);
const word = (done) => out.push(done ? "yes" : "no");
for (const row of rows.slice(1)) {
  const [what, a, b] = row.trim().split(" ");
  if (what === "doctor") doctors.set(a, new Doctor(a, Number(b)));
  else if (what === "accept") out.push(doctor(a).accept(patient(b)));
  else if (what === "move") out.push(patient(a).moveTo(doctor(b)));
  else if (what === "hand") out.push(doctor(a).handOver(doctor(b)));
  else if (what === "release") word(doctor(a).release(patient(b)));
  else if (what === "leave") word(patient(a).leave());
  else if (what === "patients") out.push(doctor(a).patients().map((p) => p.name()).join(" ") || "-");
  else {
    const d = patient(a).doctor();
    out.push(d === null ? "-" : d.name());
  }
}
console.log(out.join("\n"));
