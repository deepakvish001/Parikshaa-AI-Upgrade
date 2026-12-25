const records = new WeakMap();

function lookUp(vault, p, pin) {
  const r = records.get(vault).get(p.name + " " + p.bed);
  if (!r) return "UNKNOWN";
  return r.pin === pin ? r : "DENIED";
}

class Vault {
  constructor() {
    records.set(this, new Map());
  }
  admit(p, pin) {
    const mine = records.get(this);
    if (mine.has(p.name + " " + p.bed)) return "ALREADY";
    mine.set(p.name + " " + p.bed, { pin, notes: [] });
    return "OK";
  }
  write(p, pin, word) {
    const r = lookUp(this, p, pin);
    if (typeof r === "string") return r;
    r.notes.push(word);
    return "OK";
  }
  read(p, pin) {
    const r = lookUp(this, p, pin);
    if (typeof r === "string") return r;
    return r.notes.length ? r.notes.length + " " + r.notes[r.notes.length - 1] : "EMPTY";
  }
  changePin(p, oldPin, newPin) {
    const r = lookUp(this, p, oldPin);
    if (typeof r === "string") return r;
    r.pin = newPin;
    return "OK";
  }
  drop(p, pin) {
    const r = lookUp(this, p, pin);
    if (typeof r === "string") return r;
    records.get(this).delete(p.name + " " + p.bed);
    return r.notes.length;
  }
  move(other, p, pin) {
    const r = lookUp(this, p, pin);
    if (typeof r === "string") return r;
    if (records.get(other).has(p.name + " " + p.bed)) return "ALREADY";
    records.get(other).set(p.name + " " + p.bed, r);
    records.get(this).delete(p.name + " " + p.bed);
    return "OK";
  }
}

const lines = require("fs").readFileSync(0, "utf8").split("\n");
const [n, q] = lines[0].split(" ").map(Number);
const patients = [null];
for (let i = 1; i <= n; i++) {
  const [name, bed] = lines[i].split(" ");
  patients.push(Object.freeze({ name, bed: Number(bed) }));
}
const vaults = [new Vault(), new Vault()];
const out = [];
for (let k = 0; k < q; k++) {
  const w = lines[1 + n + k].split(" ");
  if (w[0] === "copy") {
    patients.push(Object.freeze({ ...patients[Number(w[1])] }));
    continue;
  }
  const vault = vaults[Number(w[1])];
  const p = patients[Number(w[2])];
  const pin = Number(w[3]);
  if (w[0] === "admit") out.push(vault.admit(p, pin));
  else if (w[0] === "write") out.push(vault.write(p, pin, w[4]));
  else if (w[0] === "read") out.push(vault.read(p, pin));
  else if (w[0] === "pin") out.push(vault.changePin(p, pin, Number(w[4])));
  else if (w[0] === "drop") out.push(vault.drop(p, pin));
  else out.push(vault.move(vaults[1 - Number(w[1])], p, pin));
}
const open = vaults.reduce((sum, v) => sum + Reflect.ownKeys(v).length, 0);
out.push("open " + open);
console.log(out.join("\n"));
