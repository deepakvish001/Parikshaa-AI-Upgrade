const tokens = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const read = () => tokens[pos++];

function shoot(set) {
  set.lightsOn();
  try {
    const text = set.roll();
    return set.overtime() ? "pack up" : text;
  } catch (e) {
    if (e.name === "PowerCut") throw e;
    return `retake: ${e.message}`;
  } finally {
    set.lightsOff();
  }
}

const q = Number(read());
const limit = Number(read());
const out = [];
for (let t = 1; t <= q; t++) {
  const minutes = Number(read());
  const how = read();
  const log = [];
  let spent = 0;
  const set = {
    lightsOn() {
      log.push("on");
    },
    lightsOff() {
      log.push("off");
    },
    roll() {
      log.push("roll");
      spent = minutes;
      if (how === "blur") throw new Error(`blur on take ${t}`);
      if (how === "power") {
        const e = new Error(`power cut at take ${t}`);
        e.name = "PowerCut";
        throw e;
      }
      return `print take ${t}`;
    },
    overtime() {
      return spent > limit;
    },
  };
  let result;
  try {
    result = shoot(set);
  } catch (e) {
    result = `shut: ${e.message}`;
  }
  out.push(`${log.join(" ")} -> ${result}`);
}
console.log(out.join("\n"));
