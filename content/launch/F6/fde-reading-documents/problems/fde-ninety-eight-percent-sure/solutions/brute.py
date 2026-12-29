import json


def bar_of(rows, limit, least):
    for bar in range(101):
        if all(r["sure"] != bar for r in rows):
            continue
        over = [r["right"] for r in rows if r["sure"] >= bar]
        if len(over) >= least and over.count(False) * 1000 <= limit * len(over):
            return bar
    return None


for _ in range(int(input())):
    c = json.loads(input())
    bars = {}
    for r in c["history"]:
        if r["field"] not in bars:
            bars[r["field"]] = bar_of([x for x in c["history"] if x["field"] == r["field"]], c["limit"], c["least"])
    check = {}
    for p in c["papers"]:
        safe = [f for f, v in p["fields"].items() if v["value"] is not None and bars.get(f) is not None and bars[f] <= v["sure"]]
        check[p["id"]] = sorted(set(p["fields"]) - set(safe))
    print(json.dumps({"bars": bars, "check": check}, sort_keys=True))
