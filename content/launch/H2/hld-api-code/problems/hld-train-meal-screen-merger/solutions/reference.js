function screen(fields, needs, deadline, call) {
  const wanted = new Map(); // service -> the names to ask it for
  const want = (field) => {
    const [service, name] = field.split(".");
    if (!wanted.has(service)) {
      wanted.set(service, new Set());
      if (service in needs) want(needs[service]);
    }
    wanted.get(service).add(name);
  };
  fields.forEach(want);

  const workOut = (service) => {
    let start = 0;
    let given = null;
    if (service in needs) {
      const [giver, name] = needs[service].split(".");
      const { reason, moment, data } = result(giver);
      if (reason !== null || moment === deadline) return { reason: "skipped", moment: 0 };
      [start, given] = [moment, data[name]];
    }
    const [ms, data] = call(service, [...wanted.get(service)], given);
    if (start + ms > deadline) return { reason: "late", moment: deadline };
    return { reason: data === null ? "failed" : null, moment: start + ms, data };
  };
  const results = new Map(); // service -> { reason or null, the moment it was over, data }
  const result = (service) => {
    if (!results.has(service)) results.set(service, workOut(service));
    return results.get(service);
  };

  const data = {};
  const why = {};
  for (const field of fields) {
    const [service, name] = field.split(".");
    const answer = result(service);
    data[field] = answer.reason === null ? answer.data[name] : null;
    if (answer.reason !== null) why[field] = answer.reason;
  }
  const ms = Math.max(...[...results.values()].map(({ moment }) => moment));
  return { data, why, partial: Object.keys(why).length > 0, ms };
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
