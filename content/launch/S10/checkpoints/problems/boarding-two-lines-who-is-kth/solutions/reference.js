const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [line, number], for example ["A", 3]. All values are below 2^53.
function whoIsKth(p, q, a, b, k) {
  const fromA = (m) => {
    const rest = m % (a + b);
    const x = ((m - rest) / (a + b)) * a + Math.min(rest, a);
    return Math.max(Math.min(x, p), m - q);
  };
  const x = fromA(k);
  if (x > fromA(k - 1)) return ["A", x];
  return ["B", k - x];
}

const [p, q, a, b] = data;
console.log(data.slice(5).map((k) => whoIsKth(p, q, a, b, k).join(" ")).join("\n"));
