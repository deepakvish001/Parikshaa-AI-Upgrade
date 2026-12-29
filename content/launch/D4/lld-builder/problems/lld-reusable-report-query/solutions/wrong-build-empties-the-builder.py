class ReportQuery:
    def __init__(self, table, columns, conditions, order, limit):
        self._table = table
        self._columns = list(columns)
        self._conditions = list(conditions)
        self._order = order
        self._limit = limit

    def text(self):
        words = f"select {', '.join(self._columns) or '*'} from {self._table}"
        if self._conditions:
            words += " where " + " and ".join(f"{c} = {v}" for c, v in self._conditions)
        if self._order is not None:
            words += f" order by {self._order}"
        if self._limit is not None:
            words += f" limit {self._limit}"
        return words

    def columns(self):
        return list(self._columns)

    def to_builder(self):
        builder = QueryBuilder(self._table)
        for name in self._columns:
            builder.column(name)
        for column, value in self._conditions:
            builder.where(column, value)
        return builder.order_by(self._order).limit(self._limit)


class QueryBuilder:
    def __init__(self, table):
        self._table = table
        self._columns, self._conditions = [], []
        self._order = self._limit = None

    def column(self, name):
        if name not in self._columns:
            self._columns.append(name)
        return self

    def where(self, column, value):
        self._conditions.append((column, value))
        return self

    def order_by(self, column):
        self._order = column
        return self

    def limit(self, count):
        self._limit = count
        return self

    def build(self):
        if self._limit is not None and self._order is None:
            raise ValueError("a limit needs an order")
        made = ReportQuery(self._table, self._columns, self._conditions, self._order, self._limit)
        self.__init__(self._table)
        return made


# ---- The program around your classes. ----
def main():
    builders = {b: QueryBuilder("exam") for b in "abc"}
    reports = {}
    for _ in range(int(input())):
        name, x, *a = input().split()
        if name == "table":
            builders[x] = QueryBuilder(a[0])
        elif name == "column":
            builders[x].column(a[0])
        elif name == "where":
            builders[x].where(a[0], a[1])
        elif name == "order":
            builders[x].order_by(a[0])
        elif name == "limit":
            builders[x].limit(int(a[0]))
        elif name == "top":
            builders[x].column("marks").order_by("marks").limit(3)
        elif name == "build":
            try:
                reports[a[0]] = builders[x].build()
            except ValueError:
                print("refused")
        elif x not in reports:
            print("none")
        elif name == "show":
            print(reports[x].text())
        elif name == "scribble":
            got = reports[x].columns()
            got.append("scribble")
            print(" ".join(got))
        else:
            builders[a[0]] = reports[x].to_builder()


main()
