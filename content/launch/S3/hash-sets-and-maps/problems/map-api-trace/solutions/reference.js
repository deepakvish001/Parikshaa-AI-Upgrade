const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const q = Number(data[0]);
const store = new Map();
const out = [];
let p = 1;
for (let i = 0; i < q; i++) {
  const op = data[p++];
  if (op === "size") {
    out.push(String(store.size));
    continue;
  }
  const k = data[p++];
  if (op === "set") {
    store.set(k, Number(data[p++]));
  } else if (op === "get") {
    out.push(store.has(k) ? String(store.get(k)) : "MISSING");
  } else if (op === "del") {
    out.push(store.delete(k) ? "OK" : "MISSING");
  } else {
    const v = (store.has(k) ? store.get(k) : 0) + 1;
    store.set(k, v);
    out.push(String(v));
  }
}
process.stdout.write(out.join("\n") + "\n");
