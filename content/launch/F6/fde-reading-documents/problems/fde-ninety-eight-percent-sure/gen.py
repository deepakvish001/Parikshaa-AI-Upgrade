import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
FIELDS = ["invoice_no", "tariff_code", "net_kg", "origin", "buyer", "total", "date", "port"]
VALUES = ["LX-20", "8481.80", "820", "Taiwan", "श्री गणेश", 12400, "Müller", ""]
print(t)
for _ in range(t):
    fields = rng.sample(FIELDS, rng.randint(1, 6 if n > 30 else 3))
    steps = rng.sample(range(0, 101), rng.randint(2, 6)) if kind == "ties" or rng.random() < 0.4 else list(range(40, 101))
    history = []
    truth = {f: rng.choice([0.02, 0.1, 0.3, 0.6]) for f in fields}
    for _ in range(rng.randint(0, n)):
        f = rng.choice(fields)
        s = rng.choice(steps)
        bad = truth[f]
        if kind == "wave":
            bad = 0.7 if s >= 90 else 0.03
        history.append({"field": f, "sure": s, "right": rng.random() >= bad})
    limit = rng.choice([0, 1000, 100, 200, 250, 333, 500]) if n <= 30 else rng.choice([0, 20, 50, 100, 200, 300])
    least = rng.choice([1, 1, 2, 3, 5]) if n <= 30 else rng.choice([1, 5, 20, 50])
    papers = []
    for i in range(rng.randint(0, 30 if n > 200 else 4)):
        some = rng.sample(FIELDS, rng.randint(0, 5)) if rng.random() < 0.3 else rng.sample(fields, rng.randint(1, len(fields)))
        papers.append({"id": "P-%d" % (i + 1), "fields": {f: {"value": None if rng.random() < 0.15 else rng.choice(VALUES), "sure": rng.choice(steps + [100])} for f in some}})
    print(json.dumps({"history": history, "papers": papers, "limit": limit, "least": least}, ensure_ascii=False, separators=(",", ":")))
