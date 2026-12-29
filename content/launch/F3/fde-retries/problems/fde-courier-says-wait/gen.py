import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    base = rng.randint(1, 5)
    cap = rng.randint(base, 40)
    replies = []
    for i in range(rng.randint(1, n)):
        bad = [0, 429, 500, 502, 503, 504]
        status = rng.choice(bad if kind in ("busy", "asked") or rng.random() < 0.75 else [201, 400, 401, 409, 422, 501])
        r = {"status": status, "takes": rng.choice([0, 1, 2, 5, 30])}
        if status in (429, 503) and (kind == "asked" or rng.random() < 0.4):
            r["retry_after"] = rng.randint(1, 2000 if kind == "asked" else 60)
        replies.append(r)
    if kind != "busy" and rng.random() < 0.6:
        replies.append({"status": 201, "takes": 1})
    budget = rng.choice([0, 1, 3, 7, 15, 31, 60, 120]) if kind == "tight" else rng.randint(0, 5000 if kind == "asked" else 400)
    print(json.dumps({"budget": budget, "base": base, "cap": cap, "replies": replies}))
