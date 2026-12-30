const ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";

class CardCodes {
  constructor(width) {
    // TODO: keep what both ways need
  }

  encode(n) {
    return "";
  }

  decode(text) {
    return null;
  }
}

// ---- The program around your class. ----
function main() {
  const [, width, ...lines] = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const codes = new CardCodes(Number(width));
  const out = [];
  for (const line of lines) {
    const [kind, text = ""] = line.split(" ");
    out.push(kind === "code" ? codes.encode(BigInt(text)) : `${codes.decode(text) ?? "bad"}`);
  }

  console.log(out.join("\n"));
}

main();
