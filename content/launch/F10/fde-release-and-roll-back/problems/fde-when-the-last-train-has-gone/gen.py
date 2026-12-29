import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
from datetime import datetime, timedelta
seed, t, n, kind = A[0], A[1], A[2], A[3]
DAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"]
print(t)
for _ in range(t):
    ahead = rng.choice([0, 330, 345, 540, 840, -180, -420, -720] if kind != "far" else [600, 720, 840, -600, -720])
    nights = {}
    for d in DAYS:
        if rng.random() < (0.35 if kind == "few" else 0.85):
            late = rng.random() < (0.5 if kind != "past" else 0.8)
            a = rng.choice([5, 30, 45, 60, 90]) if late else rng.choice([1380, 1410, 1430, 1435])
            b = rng.choice([230, 255, 280, 300])
            nights[d] = ["%02d:%02d" % divmod(a, 60), "%02d:%02d" % divmod(b, 60)]
    base = datetime(2024, 1, 3) + timedelta(days=rng.randint(0, 2400))
    local = base + timedelta(minutes=rng.choice([0, 1, 60, 100, 200, 229, 230, 250, 279, 280, 299, 300, 700, 1379, 1380, 1410, 1430, 1439, rng.randint(0, 1439)]))
    now = local - timedelta(minutes=ahead)
    near = [(base + timedelta(days=k)).strftime("%Y-%m-%d") for k in range(-2, 14)]
    no_work = sorted(rng.sample(near, rng.randint(0, n)))
    minutes = rng.choice([1, 20, 45, 60, 120, 180, 200, 225, 240, 250, 290] if kind != "long" else [225, 250, 285, 295, 300, 301, 400, 1440])
    print(json.dumps({"now": now.strftime("%Y-%m-%dT%H:%M"), "minutes": minutes, "metro": {"ahead": ahead, "nights": nights, "no_work": no_work}}))
