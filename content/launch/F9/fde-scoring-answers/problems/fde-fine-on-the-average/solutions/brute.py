import json
from math import prod


def half_up(a, b):
    if b == 0:
        return None
    q, r = divmod(100 * a, b)
    return q + 1 if 2 * r >= b else q


for _ in range(int(input())):
    case = json.loads(input())
    res, real, least, gap = case["results"], case["real"], case["least"], case["gap"]
    total, good = len(res), len([x for x in res if x["right"]])
    kinds, few, weak, parts = {}, [], [], []
    for k in sorted(set([x["kind"] for x in res] + list(real))):
        n = len([x for x in res if x["kind"] == k])
        g = len([x for x in res if x["kind"] == k and x["right"]])
        if n < least:
            few.append(k)
        elif 100 * good * n - 100 * g * total >= gap * n * total:
            weak.append(k)
        if n > 0:
            kinds[k] = half_up(g, n)
            if k in real:
                parts.append((real[k], g, n))
    below = prod(n for _, _, n in parts)
    above = sum(w * g * (below // n) for w, g, n in parts)
    print(json.dumps({"all": half_up(good, total), "kinds": kinds, "too_few": few, "weak": weak, "real_life": half_up(above, below * sum(w for w, _, _ in parts))}, sort_keys=True))
