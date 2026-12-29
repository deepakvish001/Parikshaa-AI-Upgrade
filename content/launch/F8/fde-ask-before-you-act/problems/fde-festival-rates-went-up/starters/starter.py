import json


class Shelf:
    """The live rate sheet. It counts the writes."""

    def __init__(self, rows):
        self.sheet = {r["sku"]: dict(r) for r in rows}
        self.writes = 0

    def rows(self):
        return [dict(r) for r in self.sheet.values()]

    def price(self, sku):
        return self.sheet[sku]["price"] if sku in self.sheet else None

    def write(self, sku, price):
        self.writes += 1
        self.sheet.setdefault(sku, {"sku": sku, "group": "?"})["price"] = price


def dry_run(shelf, rule):
    # TODO: what would change? write nothing
    return {"changes": [], "biggest": None}


def real_run(shelf, changes):
    # TODO: make exactly these changes
    return {"written": [], "skipped": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        shelf, rule = Shelf(case["rows"]), case["rule"]
        dry = dry_run(shelf, dict(rule))
        early = shelf.writes
        dry["changes"] = sorted(dry["changes"], key=lambda c: c["sku"])
        seen = json.loads(json.dumps(dry["changes"]))
        for act in case["between"]:
            if act[0] == "set":
                shelf.sheet[act[1]] = {"sku": act[1], "group": act[2], "price": act[3]}
            else:
                shelf.sheet.pop(act[1], None)
        real = real_run(shelf, seen)
        real = {k: sorted(v) for k, v in real.items()}
        sheet = {k: r["price"] for k, r in shelf.sheet.items()}
        print(json.dumps({"dry": dry, "early": early, "real": real, "sheet": sheet}, sort_keys=True))


main()
