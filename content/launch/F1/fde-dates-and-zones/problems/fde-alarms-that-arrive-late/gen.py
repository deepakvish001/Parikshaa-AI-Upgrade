import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
from datetime import datetime, timedelta
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
F = "%Y-%m-%d %H:%M:%S"
for _ in range(t):
    limit = rng.choice([0, 60, 600, 3600])
    errors = {c: rng.choice([0, rng.randint(1, 900), -rng.randint(1, 900), rng.randint(3600, 90000)]) for c in rng.sample(["TC-04", "TC-11", "MC-2", "क्रेन-3", "DX-9"], rng.randint(1, 4))}
    if kind == "fast":
        errors = {c: -abs(e) for c, e in errors.items()}
    base = datetime(rng.choice([2024, 2026, 2027]), rng.choice([1, 3, 12]), rng.choice([1, 15, 28]), rng.choice([0, 12, 23]), rng.randint(0, 59), rng.randint(0, 59))
    alarms, seen = [], set()
    for i in range(rng.randint(0, n)):
        crane = rng.choice(sorted(errors))
        real = base + timedelta(seconds=rng.randint(0, 7200))
        wait = rng.choice([0, limit, limit + 1, rng.randint(1, 50), rng.randint(1, 20000)])
        alarms.append([crane, real, wait])
    order = alarms if kind == "tunnel" else rng.sample(alarms, len(alarms))
    for a in reversed(order):
        if a[0] not in seen:
            seen.add(a[0])
            a[2] = 0
    rows = [{"id": "A%d" % (i + 1), "crane": c, "made": (r - timedelta(seconds=errors[c])).strftime(F), "arrived": (r + timedelta(seconds=w)).strftime(F)} for i, (c, r, w) in enumerate(alarms)]
    print(json.dumps({"alarms": rows, "limit": limit}))
