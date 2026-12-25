function safeStringify(root) {
  const path = [];
  return JSON.stringify(root, function (key, value) {
    while (path.length > 0 && path[path.length - 1] !== this) path.pop();
    if (value === undefined) return "[Missing]";
    if (value !== null && typeof value === "object") {
      if (key !== "" && (value === root || value === this)) return "[Circular]";
      path.push(value);
    }
    return value;
  });
}

const lines = require("fs").readFileSync(0, "utf8").split("\n");
const n = Number(lines[0]);
const rows = [];
for (let i = 1; i <= n; i++) rows.push(lines[i].trim().split(/\s+/));
const nodes = rows.map((r) => (r[0] === "a" ? [] : {}));
const read = (token) => {
  if (token === "u") return undefined;
  if (token === "z") return null;
  if (token[0] === "@") return nodes[Number(token.slice(1))];
  return token[0] === "n" ? Number(token.slice(1)) : token.slice(1);
};
rows.forEach((r, i) => {
  const k = Number(r[1]);
  for (let j = 0; j < k; j++) {
    if (r[0] === "a") nodes[i].push(read(r[2 + j]));
    else nodes[i][r[2 + 2 * j]] = read(r[3 + 2 * j]);
  }
});
const first = safeStringify(nodes[0]);
const second = safeStringify(nodes[0]);
console.log(first === second ? first : "not stable");
