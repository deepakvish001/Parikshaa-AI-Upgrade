import json
import re

NUMBER = re.compile(r"-?(0|[1-9][0-9]*)(?:\.([0-9]+))?")
DATE = re.compile(r"[0-9]{4}-[0-9]{2}-[0-9]{2}")


def widen(column, values):
    cells = [v for v in values if v]
    kind = column["kind"]
    if kind == "date" and all(DATE.fullmatch(c) for c in cells):
        return column
    if kind in ("whole", "decimal"):
        numbers = [NUMBER.fullmatch(c) for c in cells]
        if all(numbers):
            after = column.get("places", 0)
            before = column["digits"] - after
            for m in numbers:
                before = max(before, len(m[1]))
                after = max(after, len(m[2] or ""))
            if after == 0:
                return {"kind": "whole", "digits": before}
            return {"kind": "decimal", "digits": before + after, "places": after}
    holds = {
        "whole": max([column.get("digits", 0)] + [len(c.strip("-")) for c in cells if NUMBER.fullmatch(c)]) + 1,
        "decimal": column.get("digits", 0) + 2,
        "date": 10,
        "text": column.get("length", 0),
    }[kind]
    return {"kind": "text", "length": max([holds] + [len(c) for c in cells])}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(widen(case["column"], case["values"]), sort_keys=True))


main()
