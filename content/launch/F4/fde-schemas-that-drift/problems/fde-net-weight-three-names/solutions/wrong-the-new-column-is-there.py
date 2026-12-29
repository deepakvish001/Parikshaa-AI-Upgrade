import json
from decimal import Decimal


def read_sheet(fields, day, rows):
    result = {"rows": [], "conflicts": [], "late": []}
    old_names = set()
    for number, row in enumerate(rows, 1):
        record, clash = {"row": number}, False
        for f in fields:
            newest = f["names"][-1]
            filled = [(name, (row.get(name) or "").strip()) for name in f["names"]]
            filled = [(name, text) for name, text in filled if text]
            old_names.update(name for name, _ in filled if name != newest)
            readable = [x for x in filled if x[0] == newest] if newest in row else filled
            if day > f["old_until"]:
                readable = [x for x in filled if x[0] == newest]
                if filled and not readable:
                    result["late"].append([number, f["field"]])
            different = {Decimal(text) if f["number"] else text for _, text in readable}
            if len(different) > 1:
                result["conflicts"].append([number, f["field"]])
                clash = True
            record[f["field"]] = readable[-1][1] if readable else None
        if not clash:
            result["rows"].append(record)
    result["old_names"] = sorted(old_names)
    return result


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(read_sheet(case["fields"], case["day"], case["rows"]), sort_keys=True))


main()
