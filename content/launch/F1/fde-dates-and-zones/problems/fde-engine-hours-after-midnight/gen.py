import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
from datetime import datetime, timedelta
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
F = "%Y-%m-%dT%H:%MZ"
ALL = {"Pune": 330, "Chennai": 330, "Dubai": 240, "Singapore": 480, "Office": 0, "Kathmandu": 345}
for _ in range(t):
    offsets = {s: ALL[s] for s in rng.sample(sorted(ALL), rng.randint(1, 4))}
    now = datetime(rng.choice([2024, 2026, 2027]), rng.choice([1, 3, 7]), rng.choice([1, 2, 15]), rng.randint(0, 23), rng.randint(0, 59))
    runs = []
    for i in range(rng.randint(0, n)):
        site = rng.choice(sorted(offsets))
        start = now - timedelta(minutes=rng.randint(0, 6000))
        if kind == "midnight" and rng.random() < 0.7:
            start = start.replace(hour=0, minute=0) - timedelta(minutes=offsets[site] + rng.choice([0, 1, 30, 60]))
        length = rng.choice([0, 1, 30, 60, 1440, 1470]) if kind == "midnight" else rng.randint(0, 14400 if kind == "long" else 900)
        end = start + timedelta(minutes=length)
        if end > now or rng.random() < 0.1:
            end = None
        if start > now:
            start = now
        runs.append({"site": site, "start": start.strftime(F), "end": end and end.strftime(F)})
    print(json.dumps({"offsets": offsets, "runs": runs, "now": now.strftime(F)}))
