const n = Number(require("fs").readFileSync(0, "utf8").trim().split(/\s+/)[0]);

// Row i (1..n) is n - i spaces and then i '#'.
function staircase(n) {
  const out = [];
  for (let i = 1; i <= n; i++) {
    const gap = n - i;
    out.push(" ".repeat(gap) + "#".repeat(i));
  }
  return out.join("\n") + "\n";
}

process.stdout.write(staircase(n));
