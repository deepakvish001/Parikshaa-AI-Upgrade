import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
names = ["hotel prices", "train times", "fort tickets", "camel ride", "weather", "मौसम", "menu", "map", "review check", "photo"]
print(t)
for _ in range(t):
    m = rng.randint(0, n)
    small = n < 30
    steps = []
    for i in range(m):
        most_p = rng.choice([0, 50, 100, 200, 400, 900]) if small else rng.randint(0, 6000)
        most_s = rng.choice([0, 1, 5, 10, 20, 40]) if small else rng.randint(0, 60)
        full = rng.random() < (0.7 if kind == "exact" else 0.25)
        p = most_p if full else rng.randint(0, most_p)
        if rng.random() < (0.4 if kind == "nobill" else 0.1):
            p = None
        steps.append({"name": names[i % 10] + ("" if i < 10 else " %d" % (i // 10)), "most_paise": most_p, "most_seconds": most_s, "paise": p, "seconds": most_s if full else rng.randint(0, most_s)})
    closing = {"most_paise": rng.choice([0, 100, 300]), "most_seconds": rng.choice([0, 5, 15])}
    start = rng.choice([0, 0, 3, 12])
    k = rng.randint(0, m)
    paid = sum(s["most_paise"] if s["paise"] is None else s["paise"] for s in steps[:k])
    took = sum(s["seconds"] for s in steps[:k])
    budget = paid + closing["most_paise"] + rng.choice([0, 0, 1, 50, 400, 3000])
    deadline = start + took + closing["most_seconds"] + rng.choice([0, 0, 1, 10, 60, 200])
    if kind == "tight" and rng.random() < 0.3:
        budget, deadline = budget // 3, deadline // 2
    elif kind == "tight" and rng.random() < 0.4:
        budget = max(0, budget - 1)
    print(json.dumps({"budget": min(budget, 100000), "deadline": min(deadline, 1000), "closing": closing, "start": start, "steps": steps}, ensure_ascii=False))
