import json


def stands_by(sheet, q):
    for row in reversed(sheet):
        if row["q"] == q and row["label"] is not None and row["label"].strip():
            return row["label"].strip().lower()
    return None


for _ in range(int(input())):
    c = json.loads(input())
    done, same, diff = [], 0, []
    for q in sorted({r["q"] for r in c["first"]}):
        a, b = stands_by(c["first"], q), stands_by(c["second"], q)
        if a is None or b is None:
            continue
        done.append(q)
        if a == b:
            same += 1
        else:
            diff.append([min(a, b), max(a, b)])
    mixed = []
    for pair in sorted(diff):
        if not mixed or mixed[-1][:2] != pair:
            mixed.append(pair + [diff.count(pair)])
    mixed.sort(key=lambda m: m[2], reverse=True)
    n = len(done)
    percent = None
    if n:
        percent = 100 * same // n
        if 2 * (100 * same - percent * n) >= n:
            percent += 1
    print(json.dumps({"both": n, "same": same, "percent": percent, "mixed": mixed}, sort_keys=True))
