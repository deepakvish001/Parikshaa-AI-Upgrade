const realStringify = JSON.stringify;
JSON.stringify = (v) => {
  if (typeof v !== "string") throw new Error("JSON.stringify is only for strings here");
  return realStringify(v);
};

function toText(value) {
  const open = new Set();
  const write = (key, v) => {
    for (let i = 0; i < 2; i++) {
      if (v !== null && typeof v === "object" && typeof v.toJSON === "function") v = v.toJSON(key);
    }
    if (v === null) return "null";
    if (typeof v === "string") return JSON.stringify(v);
    if (typeof v === "number") return Number.isFinite(v) ? String(v) : "null";
    if (typeof v === "boolean") return String(v);
    if (typeof v !== "object") return undefined;
    if (open.has(v)) throw new TypeError("circular");
    open.add(v);
    let text;
    if (Array.isArray(v)) {
      text = "[" + v.map((item, i) => write(String(i), item) ?? "null").join(",") + "]";
    } else {
      const parts = [];
      for (const k of Object.keys(v)) {
        const piece = write(k, v[k]);
        if (piece !== undefined) parts.push(JSON.stringify(k) + ":" + piece);
      }
      text = "{" + parts.join(",") + "}";
    }
    open.delete(v);
    return text;
  };
  return write("", value);
}

const lines = require("fs").readFileSync(0, "utf8").split("\n");
const [n, q] = lines[0].trim().split(/\s+/).map(Number);
const rows = [];
for (let i = 1; i <= n; i++) rows.push(lines[i].trim().split(/\s+/));
const nodes = rows.map((r) => (r[0] === "a" ? [] : {}));
const read = (token) => {
  if (token === "u") return undefined;
  if (token === "z") return null;
  if (token === "t") return true;
  if (token === "f") return false;
  if (token === "x") return () => 1;
  if (token === "nan") return NaN;
  if (token === "inf") return Infinity;
  if (token === "neg0") return -0;
  if (token[0] === "@") return nodes[Number(token.slice(1))];
  return token[0] === "n" ? Number(token.slice(1)) : token.slice(1);
};
rows.forEach((r, i) => {
  if (r[0] === "w") nodes[i].toJSON = (key) => "at:" + key;
  else if (r[0] === "j") {
    const result = () => read(r[1]);
    nodes[i].toJSON = result;
  } else {
    const k = Number(r[1]);
    for (let j = 0; j < k; j++) {
      if (r[0] === "a") nodes[i].push(read(r[2 + j]));
      else nodes[i][r[2 + 2 * j]] = read(r[3 + 2 * j]);
    }
  }
});
const out = [];
for (const token of lines[n + 1].trim().split(/\s+/).slice(0, q)) {
  try {
    out.push(String(toText(read(token))));
  } catch (e) {
    out.push(e instanceof TypeError ? "circular" : "error " + e.message);
  }
}
console.log(out.join("\n"));
