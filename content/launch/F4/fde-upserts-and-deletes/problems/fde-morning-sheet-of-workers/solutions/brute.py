import json


def by_walking(table, sheet):
    done = {"added": 0, "changed": 0, "same": 0}
    for new in sheet:
        found = [i for i, old in enumerate(table) if old["branch"] == new["branch"] and old["code"] == new["code"]]
        if not found:
            top = 0
            for old in table:
                top = max(top, old["id"])
            table = table + [{"id": top + 1, **new}]
            done["added"] += 1
        elif {"id": table[found[0]]["id"], **new} == table[found[0]]:
            done["same"] += 1
        else:
            at = found[0]
            table = table[:at] + [{"id": table[at]["id"], **new}] + table[at + 1:]
            done["changed"] += 1
    return done, table


for _ in range(int(input())):
    c = json.loads(input())
    counts, after = by_walking(c["table"], c["sheet"])
    print(json.dumps({"counts": counts, "table": sorted(after, key=lambda r: r["id"])}, sort_keys=True))
