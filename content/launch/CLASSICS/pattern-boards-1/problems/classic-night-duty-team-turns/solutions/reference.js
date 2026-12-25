const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class DutyList {
  constructor(names, k) {
    this.names = names;
    this.k = k;
    this.idx = Array.from({ length: k }, (_, i) => i);
    this.done = false;
  }

  hasNext() {
    return !this.done;
  }

  next() {
    if (this.done) return "-";
    const { idx, k } = this;
    const n = this.names.length;
    const team = idx.map((i) => this.names[i]).join("");
    let i = k - 1;
    while (i >= 0 && idx[i] === n - k + i) i--;
    if (i < 0) {
      this.done = true;
    } else {
      idx[i]++;
      for (let j = i + 1; j < k; j++) idx[j] = idx[j - 1] + 1;
    }
    return team;
  }
}

const [names, k, calls] = data;
const duty = new DutyList(names, Number(k));
const out = [];
for (const call of calls) out.push(call === "H" ? (duty.hasNext() ? "yes" : "no") : duty.next());
console.log(out.join("\n"));
