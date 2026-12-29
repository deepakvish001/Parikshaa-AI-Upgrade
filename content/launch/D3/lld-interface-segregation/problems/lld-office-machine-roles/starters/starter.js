// JavaScript has no interfaces. A class plays a role when it has the method:
//   CanPrint: printPage(page)
//   CanScan:  scanPage(page)
//   CanFax:   faxPage(page, number)

class SimplePrinter {
  #name;
  constructor(name) {
    this.#name = name;
  }

  printPage(page) {
    return `${this.#name} printed ${page}`;
  }

  scanPage(page) {
    return ""; // this machine cannot scan
  }

  faxPage(page, number) {
    return ""; // this machine cannot fax
  }
}

class CopyMachine {
  constructor(name) {} // TODO
  printPage(page) {
    return "";
  }

  scanPage(page) {
    return "";
  }

  faxPage(page, number) {
    return "";
  }
}

class OfficeMachine {
  #name;
  #scans = 0;
  constructor(name) {
    this.#name = name;
  }

  printPage(page) {
    return `${this.#name} printed ${page}`;
  }

  scanPage(page) {
    this.#scans++;
    return `${this.#name} scan ${this.#scans} ${page}`;
  }

  faxPage(page, number) {
    return `${this.#name} sent ${page} to ${number}`;
  }
}

// ---- The program around your classes. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const kinds = { simple: SimplePrinter, copy: CopyMachine, office: OfficeMachine };
const methods = { print: "printPage", scan: "scanPage", fax: "faxPage" };
const machines = new Map();
for (const row of rows.slice(1)) {
  const [what, name, ...rest] = row.trim().split(" ");
  if (kinds[what]) {
    machines.set(name, new kinds[what](name));
    continue;
  }

  const m = machines.get(name);
  const has = (role) => typeof m[methods[role]] === "function";
  if (what === "can") out.push(Object.keys(methods).filter(has).join(" ") || "-");
  else out.push(has(what) ? m[methods[what]](...rest) : "cannot");
}

console.log(out.join("\n"));
