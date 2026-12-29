import json


def for_caller(rows, caller, k):
    orders = {}
    for r in rows:
        if caller["scheme"] is not None and r["scheme"] != caller["scheme"]:
            continue
        if r["districts"] and caller["district"] not in r["districts"]:
            continue
        if r["lang"] != caller["lang"]:
            continue
        if caller["day"] < r["start"] or (r["end"] is not None and caller["day"] > r["end"]):
            continue
        orders.setdefault(r["order"], []).append(r)
    ranked = []
    for name, found in orders.items():
        best = max(r["score"] for r in found)
        text = min(found, key=lambda r: (r["lang"] != caller["lang"], r["lang"] != "en", r["lang"]))
        ranked.append((-best, name, text["id"]))
    return [row_id for _, _, row_id in sorted(ranked)[:k]]


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(for_caller(case["rows"], case["caller"], case["k"])))


main()
