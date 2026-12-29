import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
from datetime import date, timedelta
seed, t, span, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    first = date(rng.choice([2023, 2024]), rng.choice([2, 2, 6, 12]), rng.randint(1, 28))
    n = rng.randint(1, span)
    readings, kwh = {}, rng.randint(0, 90000)
    for i in range(n):
        kwh += rng.randint(0, 400)
        if rng.random() < 0.85:
            readings[str(first + timedelta(days=i))] = kwh
    size = rng.randint(1, max(1, min(12, n)))
    nights = []
    for _ in range(rng.randint(1, 12 if kind == "dark" else 5)):
        if kind in ("size", "dark") and rng.random() < 0.7:
            size = rng.randint(1, max(2, min(14, n)))
        power = rng.randint(0, 9) if kind != "mix" else rng.randint(0, 30)
        nights.append({"days": size, "power": power})
    if rng.random() < 0.6:
        nights[-1]["power"] = None
        if rng.random() < 0.3 and len(nights) < 12:
            nights.append({"days": rng.randint(1, 9), "power": None})
    print(json.dumps({"first": str(first), "last": str(first + timedelta(days=n - 1)), "readings": readings, "nights": nights}))
