"use strict";
function wrap(plots) {
  const own = {
    sub: (a, b) => wrap(plots.subarray(a, b)),
    copy: () => wrap(plots.subarray()),
    water(x) {
      for (let i = 0; i < plots.length; i++) plots[i] += x;
    },
  };
  const position = (key) => {
    if (typeof key !== "string" || !/^-?\d+$/.test(key)) return null;
    const k = Number(key);
    return k < 0 ? k + plots.length : k;
  };
  const inside = (i) => i >= 0 && i < plots.length;
  return new Proxy(plots, {
    get(target, key) {
      const i = position(key);
      if (i !== null) return inside(i) ? target[i] : undefined;
      if (key === Symbol.toStringTag) return "Strip";
      if (Object.hasOwn(own, key)) return own[key];
      const value = Reflect.get(target, key);
      return typeof value === "function" ? value.bind(target) : value;
    },
    set(target, key, x) {
      const i = position(key);
      if (i === null || !inside(i)) return false;
      target[i] = x;
      return true;
    },
    has(target, key) {
      const i = position(key);
      return i === null ? Reflect.has(target, key) : inside(i);
    },
  });
}

function openStrip(buffer, start, len) {
  return wrap(new Uint8ClampedArray(buffer, start, len));
}

const lines = require("fs").readFileSync(0, "utf8").split("\n");
const [n, q] = lines[0].split(" ").map(Number);
const buffer = new ArrayBuffer(n);
const land = new Uint8Array(buffer);
const strips = [openStrip(buffer, 0, n)];
const out = [];
for (let c = 1; c <= q; c++) {
  const p = lines[c].trim().split(" ");
  const op = p[0];
  if (op === "LAND") {
    out.push(land.join(" "));
    continue;
  }
  const s = strips[Number(p[1]) - 1];
  if (op === "SUB" || op === "COPY") {
    const made = op === "SUB" ? s.sub(Number(p[2]), Number(p[3])) : s.copy();
    strips.push(made);
    out.push(String(made.length));
  } else if (op === "SET") {
    try {
      s[Number(p[2])] = Number(p[3]);
      out.push(String(s[Number(p[2])]));
    } catch (error) {
      if (!(error instanceof TypeError)) throw error;
      out.push("OUT");
    }
  } else if (op === "GET") {
    const v = s[Number(p[2])];
    out.push(v === undefined ? "NONE" : String(v));
  } else if (op === "HAS") out.push(Number(p[2]) in s ? "YES" : "NO");
  else if (op === "WATER") {
    s.water(Number(p[2]));
    out.push("OK");
  } else if (op === "SHOW") out.push([...s].join(" ") || "EMPTY");
  else out.push(Object.prototype.toString.call(s));
}
console.log(out.join("\n"));
