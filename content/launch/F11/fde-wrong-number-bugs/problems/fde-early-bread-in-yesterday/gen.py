import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
import datetime
seed, t, n, kind = A[0], A[1], A[2], A[3]
places = [("Kothrud", 330), ("Dubai Creek", 240), ("Thamel", 345), ("Café Lisboa", 0), ("Jackson Heights", -300), ("Auckland", 780), ("Sadar", 330)]
print(t)
for _ in range(t):
    chosen = rng.sample(places, rng.randint(1, 3))
    if kind == "home":
        chosen = [places[0]]
    branches = [{"name": p, "clock": c, "day_starts": rng.choice([0, 120, 240, 240, 300])} for p, c in chosen]
    first = datetime.date(2026, rng.choice([1, 2, 3, 12]), rng.randint(1, 28))
    days = rng.randint(1, 31 if kind == "month" else 3)
    last = first + datetime.timedelta(days=days - 1)
    bills = []
    for _ in range(rng.randint(0, n)):
        b = rng.choice(branches)
        day = first + datetime.timedelta(days=rng.randint(-1, days))
        begins = datetime.datetime.combine(day, datetime.time()) + datetime.timedelta(minutes=b["day_starts"] - b["clock"])
        x = rng.random()
        if x < (0.6 if kind == "edges" else 0.15):
            after = rng.choice([-1, 0, 0, 1, 59, 60, 86399, 86400])
        elif x < 0.7:
            after = rng.randint(0, 5 * 3600)
        else:
            after = rng.randint(0, 86399)
        at = begins + datetime.timedelta(seconds=after)
        bills.append({"branch": b["name"], "at": at.strftime("%Y-%m-%dT%H:%M:%SZ"), "paise": rng.randint(1, 10000000 if kind == "month" else 90000)})
    print(json.dumps({"first": str(first), "last": str(last), "branches": branches, "bills": bills}))
