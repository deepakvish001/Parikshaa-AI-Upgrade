"use strict";
const FIELDS = {
  scene: [0, "Uint16", false],
  take: [2, "Uint8", false],
  mood: [3, "Int8", false],
  frames: [4, "Uint32", true],
};

class TakeLog {
  constructor(buffer) {
    this.view = new DataView(buffer);
  }
  record(i) {
    const view = this.view;
    const base = 8 * i;
    const copy = {};
    for (const key in FIELDS) copy[key] = view["get" + FIELDS[key][1]](base + FIELDS[key][0], FIELDS[key][2]);
    const read = (key) => copy[key];
    return new Proxy({}, {
      get(target, key) {
        return Object.hasOwn(FIELDS, key) ? read(key) : Reflect.get(target, key);
      },
      set(target, key, value) {
        if (!Object.hasOwn(FIELDS, key)) return false;
        const [off, type, little] = FIELDS[key];
        view["set" + type](base + off, value, little);
        return true;
      },
      ownKeys() {
        return Object.keys(FIELDS);
      },
      getOwnPropertyDescriptor(target, key) {
        if (!Object.hasOwn(FIELDS, key)) return undefined;
        return { value: read(key), writable: true, enumerable: true, configurable: true };
      },
    });
  }
  *[Symbol.iterator]() {
    for (let i = 0; i < this.view.byteLength / 8; i++) {
      const r = this.record(i);
      if (r.take !== 0) yield r;
    }
  }
}

const lines = require("fs").readFileSync(0, "utf8").split("\n");
const [n, q] = lines[0].split(" ").map(Number);
const buffer = new ArrayBuffer(8 * n);
const raw = new Uint8Array(buffer);
const log = new TakeLog(buffer);
let held = null;
const out = [];
for (let c = 1; c <= q; c++) {
  const p = lines[c].trim().split(" ");
  const op = p[0];
  if (op === "SET") {
    const r = log.record(Number(p[1]));
    try {
      r[p[2]] = Number(p[3]);
      out.push(String(r[p[2]]));
    } catch (error) {
      if (!(error instanceof TypeError)) throw error;
      out.push("NO FIELD");
    }
  } else if (op === "POKE") {
    raw[Number(p[1])] = Number(p[2]);
    out.push("OK");
  } else if (op === "HOLD") {
    held = log.record(Number(p[1]));
    out.push("OK");
  } else if (op === "HELD") out.push(JSON.stringify(held));
  else if (op === "SHOW") out.push(JSON.stringify(log.record(Number(p[1]))));
  else if (op === "BYTES") out.push(raw.subarray(8 * p[1], 8 * p[1] + 8).join(" "));
  else out.push(Array.from(log, (r) => `${r.scene}:${r.take}`).join(" ") || "EMPTY");
}
console.log(out.join("\n"));
