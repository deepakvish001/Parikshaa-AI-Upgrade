import json


def flat(side, skip):
    out = {(name,): json.dumps(v) for name, v in side["common"].items()}
    for z in side["zones"]:
        if z["id"] not in skip:
            for name, v in z.items():
                if name != "id":
                    out[z["id"], name] = json.dumps(v)
    return out


for _ in range(int(input())):
    c = json.loads(input())
    a_ids = [z["id"] for z in c["before"]["zones"]]
    b_ids = [z["id"] for z in c["after"]["zones"]]
    gone = [i for i in a_ids if i not in b_ids]
    new = [i for i in b_ids if i not in a_ids]
    rows = [{"at": i, "what": "removed"} for i in gone] + [{"at": i, "what": "added"} for i in new]
    a, b = flat(c["before"], gone), flat(c["after"], new)
    for path in list(a) + [p for p in b if p not in a]:
        if a.get(path) == b.get(path):
            continue
        row = {"at": ".".join(path), "what": "changed" if path in a and path in b else "removed" if path in a else "added"}
        for key, side in (("from", a), ("to", b)):
            if path in side:
                row[key] = "***" if path[-1] in c["hidden"] else json.loads(side[path])
        rows.append(row)
    rows.sort(key=lambda r: (r["at"], r["what"]))
    print(json.dumps(rows, sort_keys=True))
