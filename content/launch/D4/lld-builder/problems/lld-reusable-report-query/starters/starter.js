class ReportQuery {
  text() {
    return ""; // TODO
  }

  columns() {
    return [];
  }

  toBuilder() {
    return new QueryBuilder("");
  }
}

class QueryBuilder {
  constructor(table) {}
  column(name) {
    return this;
  }

  where(column, value) {
    return this;
  }

  orderBy(column) {
    return this;
  }

  limit(count) {
    return this;
  }

  build() {
    return new ReportQuery();
  }
}

// ---- The program around your classes. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const builders = {};
const reports = new Map();
for (const b of ["a", "b", "c"]) builders[b] = new QueryBuilder("exam");
for (const row of rows.slice(1)) {
  const [name, x, y, z] = row.trim().split(" ");
  if (name === "table") builders[x] = new QueryBuilder(y);
  else if (name === "column") builders[x].column(y);
  else if (name === "where") builders[x].where(y, z);
  else if (name === "order") builders[x].orderBy(y);
  else if (name === "limit") builders[x].limit(Number(y));
  else if (name === "top") builders[x].column("marks").orderBy("marks").limit(3);
  else if (name === "build") {
    try {
      reports.set(y, builders[x].build());
    } catch (e) {
      out.push("refused");
    }
  } else if (!reports.has(x)) out.push("none");
  else if (name === "show") out.push(reports.get(x).text());
  else if (name === "scribble") {
    const got = reports.get(x).columns();
    got.push("scribble");
    out.push(got.join(" "));
  } else builders[y] = reports.get(x).toBuilder();
}

console.log(out.join("\n"));
