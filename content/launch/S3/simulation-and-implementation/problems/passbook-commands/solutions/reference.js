// balance * r reaches 10^18, past 2^53, so all money is BigInt paise.
const lines = require("fs").readFileSync(0, "utf8").split("\n");
const q = Number(lines[0]);
const FEE = 1500n;
const rupees = (p) => `${p / 100n}.${String(p % 100n).padStart(2, "0")}`;
let bal = 0n, fees = 0n, earned = 0n;
let done = 0;
const out = [];
for (let i = 1; i <= q; i++) {
  const [cmd, arg] = lines[i].trim().split(/\s+/);
  if (cmd === "DEPOSIT") {
    bal += BigInt(arg);
    out.push(rupees(bal));
  } else if (cmd === "WITHDRAW") {
    const x = BigInt(arg);
    const fee = done < 3 ? 0n : FEE;
    if (bal >= x + fee) {
      bal -= x + fee;
      done++;
      fees += fee;
      out.push(rupees(bal));
    } else {
      out.push("REJECTED");
    }
  } else if (cmd === "INTEREST") {
    const add = (bal * BigInt(arg)) / 10000n;
    bal += add;
    earned += add;
    out.push(rupees(add));
  } else {
    out.push(`${rupees(bal)} ${rupees(earned)} ${rupees(fees)}`);
  }
}
process.stdout.write(out.join("\n") + "\n");
