import json
from collections import Counter


def decide_night(contract, sheets):
    known = {c["name"]: c for c in contract["columns"]}

    def judge(sheet):
        if sheet["rows"] == 0:
            return [("empty", "")], []
        stops, warnings = [], []
        if 2 * sheet["rows"] < sheet["usual"]:
            stops.append(("short", ""))
        types = {c["name"]: c["type"] for c in sheet["columns"]}
        for name, want in known.items():
            serious = want["must"]
            if name not in types:
                kind = "lost"
            elif want["type"] not in ("text", types[name]) and (want["type"], types[name]) != ("decimal", "whole"):
                kind = "type"
            elif sheet["odd"].get(name, 0) > 0:
                kind = "odd"
                serious = serious and 100 * sheet["odd"][name] > contract["percent"] * sheet["rows"]
            else:
                continue
            (stops if serious else warnings).append((kind, name))
        warnings += [("new", name) for name in types if name not in known]
        return stops, warnings

    def table(counts):
        return [[kind, col, n] for (kind, col), n in sorted(counts.items(), key=lambda x: (-x[1], x[0]))]

    judged = [(s["workshop"], *judge(s)) for s in sheets]
    stop_counts = Counter(r for _, stops, _ in judged for r in stops)
    all_counts = Counter(r for _, stops, warnings in judged for r in stops + warnings)
    ours = {r: n for r, n in stop_counts.items() if all_counts[r] >= contract["together"]}
    call = []
    for workshop, stops, _ in judged:
        own = sorted(r for r in stops if r not in ours)
        if own:
            call.append([workshop, own])
    return {
        "load": [w for w, stops, _ in judged if not stops],
        "held": [w for w, stops, _ in judged if stops],
        "ours": table(ours),
        "call": call,
        "tell": table(Counter(r for _, _, warnings in judged for r in warnings)),
    }


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(decide_night(case["contract"], case["sheets"]), sort_keys=True))


main()
