import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
from datetime import date, timedelta
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
SITES = {"Pune": ["Sun"], "Dubai": ["Sat", "Sun"], "Singapore": ["Sat", "Sun"]}
for _ in range(t):
    site = rng.choice(sorted(SITES))
    weekend = list(SITES[site])
    if rng.random() < 0.1:
        weekend = rng.choice([[], ["Fri", "Sat"], ["Fri", "Sat", "Sun"]])
    base = date(rng.choice([2024, 2026, 2027]), rng.randint(1, 12), rng.randint(1, 28))
    holidays = []
    for i in range(rng.randint(0, 60 if kind == "long" else 9)):
        on = base + timedelta(days=rng.randint(0, 120 if kind == "long" else 14))
        holidays.append({"on": on.isoformat(), "site": rng.choice([site, site, "all", "Pune", "Dubai", "Singapore"])})
        if rng.random() < 0.15 and len(holidays) < 60:
            holidays.append(dict(holidays[-1]))
    holidays = holidays[:60]
    cutoff = rng.choice(["15:00", "12:00", "17:30"])
    orders = []
    for i in range(rng.randint(0, n)):
        d = base + timedelta(days=rng.randint(0, 12))
        if kind == "free" and rng.random() < 0.6:
            while d.weekday() < 5:
                d += timedelta(days=1)
        clock = rng.choice(["08:05", cutoff, cutoff[:-1] + "1", "16:40", "23:59", "00:00", "%02d:%02d" % (rng.randint(0, 23), rng.randint(0, 59))])
        days = rng.randint(0, 60) if kind == "long" else rng.choice([0, 0, 1, 1, 2, 3, 5, 7])
        orders.append({"id": "O-%d" % (100 + i), "at": d.isoformat() + " " + clock, "days": days})
    print(json.dumps({"site": site, "weekend": weekend, "holidays": holidays, "cutoff": cutoff, "orders": orders}))
