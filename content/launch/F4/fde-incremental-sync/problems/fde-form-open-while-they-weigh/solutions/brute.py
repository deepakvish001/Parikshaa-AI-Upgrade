import json

for _ in range(int(input())):
    case = json.loads(input())
    held, mark, out = dict(case["portal"]), case["mark"], []
    for now in case["runs"]:
        window = [e for e in case["entries"] if e["saved_at"] <= now and e["opened_at"] + case["overlap"] >= mark]
        put = set()
        for e in window:
            beaten = any(f["lot"] == e["lot"] and f["rev"] > e["rev"] for f in window)
            if not beaten and held.get(e["lot"], 0) < e["rev"]:
                put.add((e["lot"], e["rev"], e["bags"]))
        for lot, rev, _ in put:
            held[lot] = rev
        mark = max([mark] + [e["opened_at"] for e in window])
        out.append({"put": sorted(put), "mark": mark})
    print(json.dumps(out, sort_keys=True))
