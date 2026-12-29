class ReportQuery:
    def text(self):
        return ""  # TODO

    def columns(self):
        return []

    def to_builder(self):
        return QueryBuilder("")


class QueryBuilder:
    def __init__(self, table):
        pass

    def column(self, name):
        return self

    def where(self, column, value):
        return self

    def order_by(self, column):
        return self

    def limit(self, count):
        return self

    def build(self):
        return ReportQuery()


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
