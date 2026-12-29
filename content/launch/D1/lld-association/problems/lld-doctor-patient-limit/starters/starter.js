class Doctor {
  constructor(name, limit) {} // TODO
  name() {
    return "";
  }

  patients() {
    return [];
  }

  accept(patient) {
    return "";
  }

  release(patient) {
    return false;
  }

  handOver(other) {
    return 0;
  }
}

class Patient {
  constructor(name) {}
  name() {
    return "";
  }

  doctor() {
    return null;
  }

  moveTo(doctor) {
    return "";
  }

  leave() {
    return false;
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
