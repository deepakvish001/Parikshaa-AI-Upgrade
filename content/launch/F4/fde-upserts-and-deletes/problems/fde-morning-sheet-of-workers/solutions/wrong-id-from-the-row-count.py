import json


def apply_sheet(table, sheet):
    known = {(row["branch"], row["code"]): row for row in table}
    top = max((row["id"] for row in table), default=0)
    counts = {"added": 0, "changed": 0, "same": 0}
    for new in sheet:
        key = (new["branch"], new["code"])
        row = known.get(key)
        if row is None:
            top += 1
            row = {"id": len(table) + 1, **new}
            table.append(row)
            known[key] = row
            counts["added"] += 1
        elif row["name"] != new["name"] or row["phone"] != new["phone"]:
            row["name"], row["phone"] = new["name"], new["phone"]
            counts["changed"] += 1
        else:
            counts["same"] += 1
    return counts


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        table = case["table"]
        counts = apply_sheet(table, case["sheet"])
        print(json.dumps({"counts": counts, "table": sorted(table, key=lambda r: r["id"])}, sort_keys=True))


main()
