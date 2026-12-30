function screen(fields, needs, deadline, call) {
  // TODO: gather the names, make the calls, build the answer
  return { data: {}, why: {}, partial: true, ms: deadline };
}

// ---- The program around your function. ----
function main() {
  const [, ...lines] = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const out = [];
  for (const line of lines) {
    const { fields, needs, deadline, services } = JSON.parse(line);
    const notes = [];
    const call = (service, names, given) => {
      notes.push(`${service}(${[...names].sort().join(",")}${given === null ? "" : `<-${given}`})`);
      const { ms, data } = services[service];
      return [ms, data === null ? null : Object.fromEntries(names.map((name) => [name, data[name]]))];
    };

    const { data, why, partial, ms } = screen(fields, needs, deadline, call);
    out.push(["calls", ...notes.sort()].join(" "));
    out.push(`${ms} ${partial ? "partial" : "whole"}`);
    for (const [field, value] of Object.entries(data)) out.push([field, value ?? "null", ...(field in why ? [why[field]] : [])].join(" "));
  }

  console.log(out.join("\n"));
}

main();
