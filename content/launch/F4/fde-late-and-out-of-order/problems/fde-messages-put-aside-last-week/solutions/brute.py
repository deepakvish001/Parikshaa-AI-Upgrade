import json

for _ in range(int(input())):
    case = json.loads(input())
    letters, fails = [dict(x) for x in case["letters"]], case["fails"]
    top, calls, record, blocked = dict(case["newest"]), {}, {}, []
    while True:
        free = [x for x in letters if x["truck"] not in blocked]
        if not free:
            break
        x = min(free, key=lambda y: y["n"])
        name = x["truck"]
        if x["kind"] == "target" and x["n"] <= top.get(name, 0):
            letters.remove(x)
            continue
        calls.setdefault(name, []).append(x["id"])
        if x["id"] in fails:
            x["tries"] += 1
            blocked.append(name)
            continue
        letters.remove(x)
        row = record.setdefault(name, {"target": None, "opened": 0})
        if x["kind"] == "target":
            row["target"], top[name] = x["value"], x["n"]
        else:
            row["opened"] += x["value"]
    letters.sort(key=lambda x: x["id"])
    print(json.dumps({"calls": calls, "record": record, "left": letters}, sort_keys=True))
