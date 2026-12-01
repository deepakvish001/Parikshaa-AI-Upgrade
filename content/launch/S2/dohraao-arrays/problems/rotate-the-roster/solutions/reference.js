const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the roster after k turns in direction d ('L' or 'R'). k is a BigInt, because it can be 10^18.
function rotateRoster(names, k, d) {
  const n = names.length;
  let s = Number(k % BigInt(n));
  if (d === "R") {
    s = (n - s) % n;
  }
  const rotated = [];
  for (let i = 0; i < n; i++) {
    rotated.push(names[(s + i) % n]);
  }
  return rotated;
}

function main() {
  let pos = 0;
  const t = Number(data[pos++]);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = Number(data[pos++]);
    const k = BigInt(data[pos++]);
    const d = data[pos++];
    const names = data.slice(pos, pos + n);
    pos += n;
    out.push(rotateRoster(names, k, d).join(" "));
  }
  process.stdout.write(out.join("\n") + "\n");
}

main();
