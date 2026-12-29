import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
from datetime import date, timedelta
seed, t, span, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    start = date(rng.choice([2023, 2024]), rng.randint(1, 12), rng.randint(1, 28))
    n = rng.randint(1, span)
    day = lambda i: str(start + timedelta(days=i))
    readings = {}
    for m in range(1, rng.randint(1, 8 if span > 60 else 3) + 1):
        kwh, r = rng.randint(0, 5000), {}
        gap = rng.choice([1, 2, 4, 8]) if span < 60 else rng.choice([7, 15, 30])
        i = rng.randint(0, gap)
        while i < n and len(r) < 55:
            r[day(i)] = kwh
            kwh += rng.randint(0, 60)
            i += rng.randint(1, 2 * gap - 1)
        if r or rng.random() < 0.5:
            readings["AP-%d" % m] = r
    corrections, seen = [], set()
    meters = sorted(readings) + ["AP-9"]
    for _ in range(rng.randint(0, 20 if span > 60 else 5)):
        m = rng.choice(meters if rng.random() < 0.95 else ["AP-9"])
        have = readings.get(m, {})
        d = rng.choice(sorted(have)) if have and rng.random() < (0.45 if kind == "added" else 0.8) else day(rng.randint(0, n - 1))
        if (m, d) in seen:
            continue
        seen.add((m, d))
        new = have.get(d, 100) + rng.randint(1, 50)
        roll = rng.random()
        if roll < {"removed": 0.7, "added": 0.1}.get(kind, 0.3):
            new = None
        elif roll > 0.85 and d in have:
            new = have[d]
        corrections.append({"meter": m, "day": d, "kwh": new})
    after = rng.choice([0, 0, 1, 3, 40])
    print(json.dumps({"readings": readings, "corrections": corrections, "window": rng.choice([1, 2, 3, 7, 7, 30, 31]), "last": day(n - 1 + after)}))
