import json

FITS = {("whole", "whole"), ("whole", "decimal"), ("decimal", "decimal"), ("date", "date"), ("yesno", "yesno")}


def reasons(contract, s):
    if s["rows"] == 0:
        yield ("stop", "empty", "")
        return
    if s["usual"] / 2 > s["rows"]:
        yield ("stop", "short", "")
    want = {c["name"]: c for c in contract["columns"]}
    for name in sorted(set(want) | {c["name"] for c in s["columns"]}):
        have = [c["type"] for c in s["columns"] if c["name"] == name]
        if name not in want:
            yield ("warn", "new", name)
            continue
        bad = "stop" if want[name]["must"] else "warn"
        if not have:
            yield (bad, "lost", name)
        elif want[name]["type"] != "text" and (have[0], want[name]["type"]) not in FITS:
            yield (bad, "type", name)
        elif name in s["odd"]:
            allowed = contract["percent"] * s["rows"] // 100
            yield (bad if s["odd"][name] > allowed else "warn", "odd", name)


def work(contract, sheets):
    lines = [(s["workshop"],) + r for s in sheets for r in reasons(contract, s)]

    def many(how, kind, col):
        return sum(1 for x in lines if x[1:] == (how, kind, col))

    def table(how, least):
        seen = []
        for x in lines:
            row = [x[2], x[3], many(*x[1:])]
            if x[1] == how and row not in seen and row[2] >= least:
                seen.append(row)
        return sorted(sorted(seen), key=lambda r: r[2], reverse=True)

    out = {"load": [], "held": [], "call": [], "ours": table("stop", contract["together"]), "tell": table("warn", 1)}
    for s in sheets:
        mine = [x for x in lines if x[0] == s["workshop"] and x[1] == "stop"]
        out["held" if mine else "load"].append(s["workshop"])
        own = sorted([x[2], x[3]] for x in mine if many(*x[1:]) < contract["together"])
        if own:
            out["call"].append([s["workshop"], own])
    return out


for _ in range(int(input())):
    case = json.loads(input())
    print(json.dumps(work(case["contract"], case["sheets"]), sort_keys=True))
