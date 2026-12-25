const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function turn([x, y, z], ch) {
  if (ch === "X") return [x, -z, y];
  if (ch === "x") return [x, z, -y];
  if (ch === "Y") return [z, y, -x];
  if (ch === "y") return [-z, y, x];
  if (ch === "Z") return [-y, x, z];
  return [y, -x, z];
}

// queries[i] = [l, r, x, y, z]. Return one final point [x, y, z] per query.
function finalSpots(plan, queries) {
  const prefix = [[[1, 0, 0], [0, 1, 0], [0, 0, 1]]];
  for (const ch of plan) prefix.push(prefix[prefix.length - 1].map((c) => turn(c, ch)));
  return queries.map(([l, r, x, y, z]) => {
    const u = prefix[l - 1].map((c) => c[0] * x + c[1] * y + c[2] * z);
    const [a, b, c] = prefix[r];
    return [0, 1, 2].map((i) => a[i] * u[0] + b[i] * u[1] + c[i] * u[2] + 0);
  });
}

const q = Number(data[1]);
const plan = data[2];
const queries = [];
for (let i = 0; i < q; i++) queries.push(data.slice(3 + 5 * i, 8 + 5 * i).map(Number));
console.log(finalSpots(plan, queries).map((p) => p.join(" ")).join("\n"));
