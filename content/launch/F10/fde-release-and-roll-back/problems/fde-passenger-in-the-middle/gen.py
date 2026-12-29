import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    top = 300 if kind == "big" else 30
    notice = rng.choice([0, 1, 2, 5, 10]) if kind != "big" else rng.randint(0, 100)
    limit = notice + rng.choice([0, 1, 3, 8, 15, 20]) if kind != "big" else rng.randint(notice, top)
    sales = []
    for i in range(rng.randint(0 if kind != "stuck" else 1, n)):
        r = rng.random()
        if kind == "quiet":
            at = rng.randint(1, notice + 6)
        elif r < 0.55:
            at = rng.randint(-12, 0)
        elif r < 0.7:
            at = max(-12, notice + rng.choice([-1, 0, 1]))
        else:
            at = rng.randint(1, limit + 5)
        low = max(1, 1 - at)
        takes = rng.choice([rng.randint(low, low + 12), max(low, limit - at + rng.choice([-1, 0, 1])), max(low, notice - at + rng.choice([0, 1]))])
        if kind == "stuck" and rng.random() < 0.6:
            takes = max(low, limit - at + rng.randint(1, 40))
        pays = rng.choice([0, takes, rng.randint(0, takes), min(takes, max(0, limit - at)), min(takes, max(0, limit - at + 1)), min(takes, max(0, notice - at + 1))])
        sales.append([at, takes, pays])
    sales.sort(key=lambda s: s[0])
    rows = [{"id": "S" + str(k + 1), "at": s[0], "takes": s[1], "pays": s[2]} for k, s in enumerate(sales)]
    print(json.dumps({"notice": notice, "limit": limit, "sales": rows}))
