const ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";

class CardCodes {
  constructor(width) {
    this.width = width;
    this.base = BigInt(ALPHABET.length);
  }

  encode(n) {
    let out = "";
    for (; n > 0n; n /= this.base) out = ALPHABET[Number(n % this.base)] + out;
    return out.padStart(this.width, ALPHABET[0]);
  }

  decode(text) {
    if (text.length < this.width) return null;
    if (text.length > this.width && text[0] === ALPHABET[0]) return null;
    let n = 0n;
    for (const c of text) {
      const worth = ALPHABET.indexOf(c);
      if (worth < 0) return null;
      n = n * this.base + BigInt(worth);
    }
    return n;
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
