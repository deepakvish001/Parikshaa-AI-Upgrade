import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
NAMES = ["screen", "pharmacy", "lab", "title", "closes", "sound", "wards", "printer"]
TOWNS = ["Salem", "Erode", "Karur", "Hosur", "Madurai", "Theni", "नागरकोइल", "Tenkasi"]
def leaf():
    return rng.choice([rng.randint(0, 24), True, False, "", "Salem", "ERD", "24 h", ["ICU"], ["OPD", "ICU"], []])
def tree(depth, null, deep):
    d = {}
    for x in rng.sample(NAMES[:5] if kind == "deep" else NAMES, rng.randint(1 if depth == 1 else 0, 4 if depth > 1 else 5)):
        if null and rng.random() < (0.45 if kind == "null" else 0.15):
            d[x] = None
        elif depth < 4 and rng.random() < deep:
            d[x] = tree(depth + 1, null, deep * 0.8)
        else:
            d[x] = leaf()
    return d
print(t)
for _ in range(t):
    deep = 0.7 if kind in ("deep", "null") else 0.4
    common = tree(1, False, deep)
    towns = rng.sample(TOWNS, rng.randint(1, min(n, 8)))
    print(json.dumps({"common": common, "hospitals": [{"name": x, "own": {} if rng.random() < 0.2 else tree(1, True, deep)} for x in towns]}, ensure_ascii=False))
