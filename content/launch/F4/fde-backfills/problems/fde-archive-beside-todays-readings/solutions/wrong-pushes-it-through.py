import sys
import json


class Table:
    """The shared table. Others write to it right after some of your looks."""

    def __init__(self, rows, beside):
        self.rows = {(r["meter"], r["day"]): {"kwh": r["kwh"], "by": r["by"], "rev": 1} for r in rows}
        self.beside, self.looks, self.puts, self.calls = beside, {}, 0, 0

    def _write(self, key, kwh, by):
        rev = self.rows[key]["rev"] + 1 if key in self.rows else 1
        self.rows[key] = {"kwh": kwh, "by": by, "rev": rev}

    def _count(self):
        self.calls += 1
        if self.calls > 5000:
            sys.exit("more than 5000 calls: does your loop end?")

    def get(self, meter, day):
        self._count()
        key = (meter, day)
        seen = dict(self.rows[key]) if key in self.rows else None
        self.looks[key] = self.looks.get(key, 0) + 1
        for w in self.beside:
            if (w["meter"], w["day"]) == key and w["look"] == self.looks[key]:
                self._write(key, w["kwh"], w["by"])
        return seen

    def put(self, meter, day, kwh, rev):
        self._count()
        self.puts += 1
        key = (meter, day)
        if (self.rows[key]["rev"] if key in self.rows else 0) != rev:
            return False
        self._write(key, kwh, "archive")
        return True


def fill(archive, table):
    left = []
    for old in archive:
        meter, day = old["meter"], old["day"]
        first = True
        while True:
            row = table.get(meter, day)
            again, first = not first, False
            if not again and row is not None and row["by"] == "live":
                left.append([meter, day])
                break
            rev = 0 if row is None else row["rev"]
            if table.put(meter, day, old["kwh"], rev):
                break
    return left


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        table = Table(case["rows"], case["beside"])
        left = fill(case["archive"], table)
        end = [[m, d, r["kwh"], r["by"]] for (m, d), r in sorted(table.rows.items())]
        print(json.dumps({"left": left, "puts": table.puts, "table": end}, sort_keys=True))


main()
