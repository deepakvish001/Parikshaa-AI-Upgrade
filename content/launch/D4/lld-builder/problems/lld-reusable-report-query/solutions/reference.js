class ReportQuery {
  #table;
  #columns;
  #conditions;
  #order;
  #limit;
  constructor(table, columns, conditions, order, limit) {
    this.#table = table;
    this.#columns = [...columns];
    this.#conditions = [...conditions];
    this.#order = order;
    this.#limit = limit;
  }
  text() {
    let words = `select ${this.#columns.join(", ") || "*"} from ${this.#table}`;
    if (this.#conditions.length) words += " where " + this.#conditions.map(([c, v]) => `${c} = ${v}`).join(" and ");
    if (this.#order !== undefined) words += ` order by ${this.#order}`;
    if (this.#limit !== undefined) words += ` limit ${this.#limit}`;
    return words;
  }
  columns() {
    return [...this.#columns];
  }
  toBuilder() {
    const builder = new QueryBuilder(this.#table);
    for (const name of this.#columns) builder.column(name);
    for (const [column, value] of this.#conditions) builder.where(column, value);
    return builder.orderBy(this.#order).limit(this.#limit);
  }
}

class QueryBuilder {
  #table;
  #columns = [];
  #conditions = [];
  #order;
  #limit;
  constructor(table) {
    this.#table = table;
  }
  column(name) {
    if (!this.#columns.includes(name)) this.#columns.push(name);
    return this;
  }
  where(column, value) {
    this.#conditions.push([column, value]);
    return this;
  }
  orderBy(column) {
    this.#order = column;
    return this;
  }
  limit(count) {
    this.#limit = count;
    return this;
  }
  build() {
    if (this.#limit !== undefined && this.#order === undefined) throw new Error("a limit needs an order");
    return new ReportQuery(this.#table, this.#columns, this.#conditions, this.#order, this.#limit);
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
