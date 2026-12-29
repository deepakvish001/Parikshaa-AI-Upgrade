import json


def clean(row):
    return " ".join([row["meter"].strip().upper(), row["day"]])


for _ in range(int(input())):
    c = json.loads(input())
    table, sheet = c["table"], c["sheet"]
    names = sorted(set(table) | {clean(r) for r in sheet if r["kwh"] is not None})
    new, changed, kept = [], [], 0
    for name in names:
        final = None
        for r in reversed(sheet):
            if r["kwh"] is not None and clean(r) == name:
                final = r["kwh"]
                break
        if name not in table:
            new.append(name)
        elif final is None or final == table[name]["kwh"]:
            kept += 1
        else:
            changed.append([name, table[name]["kwh"], final])
    print(json.dumps({"preview": {"new": new, "changed": changed, "kept": kept}, "touched": False}, sort_keys=True))
