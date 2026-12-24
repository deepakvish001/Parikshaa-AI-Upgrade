const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Returns the k-th letter of the expanded code, or "-". k is a BigInt.
function kthBook(code, k) {
  const groups = [{ parts: [], size: 0n, repeat: 1n }];
  const open = [0];
  let number = 0;
  for (const ch of code) {
    if (ch >= "0" && ch <= "9") {
      number = number * 10 + Number(ch);
    } else if (ch === "(") {
      groups.push({ parts: [], size: 0n, repeat: BigInt(number) });
      open.push(groups.length - 1);
      number = 0;
    } else if (ch === ")") {
      const done = open.pop();
      const outer = groups[open[open.length - 1]];
      outer.parts.push(done);
      outer.size += groups[done].repeat * groups[done].size;
    } else {
      const outer = groups[open[open.length - 1]];
      outer.parts.push(ch);
      outer.size += 1n;
    }
  }
  if (k > groups[0].size) return "-";
  let left = k - 1n, group = 0, at = 0;
  for (;;) {
    const part = groups[group].parts[at];
    const isLetter = typeof part === "string";
    const length = isLetter ? 1n : groups[part].repeat * groups[part].size;
    if (left >= length) {
      left -= length;
      at++;
    } else if (isLetter) {
      return part;
    } else {
      left %= groups[part].size;
      group = part;
      at = 0;
    }
  }
}

console.log(kthBook(data[0], BigInt(data[1])));
