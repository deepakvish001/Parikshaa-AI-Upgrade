import datetime
import json
import re


def odd_values(types, rows):
    shapes = {
        "whole": r"-?[0-9]+",
        "decimal": r"-?[0-9]+(\.[0-9]+)?",
        "yesno": r"(?i:yes|no|y|n)",
        "date": r"[0-9]{4}-[0-9]{2}-[0-9]{2}",
    }

    def fits(kind, text):
        if kind in ("whole", "decimal"):
            try:
                int(text) if kind == "whole" else float(text)
                return True
            except ValueError:
                return False
        if not re.fullmatch(shapes[kind], text):
            return False
        if kind == "date":
            try:
                datetime.date(*map(int, text.split("-")))
            except ValueError:
                return False
        return True

    found = {column: [0, 0, []] for column in types}
    for row in rows:
        for column, kind in types.items():
            text = (row.get(column) or "").strip()
            if text == "":
                continue
            entry = found[column]
            entry[0] += 1
            if not fits(kind, text):
                entry[1] += 1
                if len(entry[2]) < 3 and text not in entry[2]:
                    entry[2].append(text)
    report = [[column, *entry] for column, entry in found.items() if entry[1] > 0]
    return sorted(report, key=lambda e: (-e[2], e[0]))


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(odd_values(case["types"], case["rows"])))


main()
