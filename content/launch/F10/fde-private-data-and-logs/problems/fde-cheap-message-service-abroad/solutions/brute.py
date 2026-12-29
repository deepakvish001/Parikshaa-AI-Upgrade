import json


def table_way(case):
    places = {"?"}
    for s in case["services"]:
        for part in ("stores", "backups", "support"):
            places |= set(s.get(part, []))
    closed = set()
    for f in case["fields"]:
        rule = case["allowed"][case["kinds"][f]] if f in case["kinds"] else [case["home"]]
        if "*" not in rule:
            closed |= places - set(rule)
    order, why = [], {}
    for i, s in enumerate(case["services"]):
        reach = set()
        for part in ("stores", "backups", "support"):
            reach |= set(s[part]) if part in s else {"?"}
        if reach & closed:
            why[s["name"]] = sorted(reach & closed)
        else:
            order.append((s["price"], i, s["name"]))
    return {"service": min(order)[2] if order else None, "why_not": why}


for _ in range(int(input())):
    print(json.dumps(table_way(json.loads(input())), sort_keys=True))
