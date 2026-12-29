import json
from fractions import Fraction as F


def children(rows, code):
    return [r["id"] for r in rows if r["school"] == code]


def compare(last, now, columns, limits):
    a, b = {r["school"] for r in last}, {r["school"] for r in now}
    pairs = []
    for x in sorted(a - b):
        for y in b - a:
            xs, ys = children(last, x), children(now, y)
            both = sum(i in ys for i in xs)
            if min(F(both, len(xs)), F(both, len(ys))) >= F(limits["alike"], 100):
                pairs.append([x, y])
    moved = []
    for x, y in [[c, c] for c in a & b] + pairs:
        was, is_now = len(children(last, x)), len(children(now, y))
        diff = abs(was - is_now)
        if diff >= limits["least"] and F(diff, was) > F(limits["percent"], 100):
            moved.append((-diff, y, {"school": y, "was": was, "now": is_now}))
    blanks = []
    for c in columns:
        p, q = [sum(1 for r in rows if r.get(c) in (None, "")) for rows in (last, now)]
        if F(q, len(now)) - F(p, len(last)) > F(limits["points"], 100):
            blanks.append({"column": c, "was": p, "now": q})
    return {
        "renamed": pairs,
        "gone": sorted(x for x in a - b if x not in [p[0] for p in pairs]),
        "new": sorted(y for y in b - a if y not in [p[1] for p in pairs]),
        "moved": [m[2] for m in sorted(moved, key=lambda m: m[:2])],
        "blanks": blanks,
    }


for _ in range(int(input())):
    case = json.loads(input())
    print(json.dumps(compare(case["last"], case["now"], case["columns"], case["limits"]), sort_keys=True))
