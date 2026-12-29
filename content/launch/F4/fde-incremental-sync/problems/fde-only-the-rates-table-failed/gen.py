import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
NAMES = ["owners", "crops", "chambers", "rates", "lots", "slips", "photos", "permits", "traders", "offers", "trucks", "dues"]
ERRORS = ["rate '12,50' is not a number", "column bags is gone", "timed out", "too many rows", "मात्रा खाली है"]
print(t)
for _ in range(t):
    k = rng.randint(1, n)
    names = rng.sample(NAMES, k)
    tables = []
    for i, name in enumerate(names):
        if kind == "chain":
            needs = [names[i - 1]] if i and rng.random() < 0.85 else []
        else:
            needs = rng.sample(names[:i], min(i, rng.choice([0, 0, 1, 1, 2, 3, 4])))
        tables.append({"name": name, "needs": needs})
    nights, mark = [], 0
    p_error = {"mix": 0.2, "chain": 0.2, "quiet": 0.1, "down": 0.1, "bad": 0.8}[kind]
    p_down = {"mix": 0.05, "chain": 0.0, "quiet": 0.0, "down": 0.25, "bad": 0.0}[kind]
    for _ in range(rng.randint(1, 6 if kind != "chain" else 3)):
        plan = {}
        for name in names:
            mark += rng.randint(1, 9)
            r = rng.random()
            if r < p_error:
                plan[name] = {"error": rng.choice(ERRORS)}
            elif r < p_error + p_down:
                plan[name] = {"down": True}
            else:
                plan[name] = {"mark": None if rng.random() < (0.6 if kind == "quiet" else 0.2) else mark}
        nights.append(plan)
    print(json.dumps({"tables": tables, "nights": nights}, ensure_ascii=False))
