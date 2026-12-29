import json


def answer(paper, before, habits, proof):
    seen, votes = {}, []
    for e in before:
        if "show" in e:
            seen[e["show"]["id"]] = e["show"]
        else:
            f = e["fix"]
            p = seen[f["id"]]
            votes = [v for v in votes if v[:2] != (f["id"], f["field"])]
            votes.append((f["id"], f["field"], p["supplier"], p["fields"][f["field"]], f["value"]))
    out = {}
    for field, text in paper["fields"].items():
        mine = [v[4] for v in votes if v[0] == paper["id"] and v[1] == field]
        if mine:
            out[field] = {"value": mine[0], "by": "person"}
            continue
        out[field] = {"value": text, "by": "model"}
        if field not in habits or text is None:
            continue
        said = [v[4] for v in votes if v[1:4] == (field, paper["supplier"], text)]
        best = 0
        for value in reversed(said):
            if said.count(value) >= proof and said.count(value) > best:
                best = said.count(value)
                out[field] = {"value": value, "by": "habit"}
    return out


for _ in range(int(input())):
    c = json.loads(input())
    ev = c["events"]
    print(json.dumps([answer(e["show"], ev[:i], c["habits"], c["proof"]) for i, e in enumerate(ev) if "show" in e], sort_keys=True))
