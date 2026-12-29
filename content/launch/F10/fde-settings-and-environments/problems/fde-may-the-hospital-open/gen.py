import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
from datetime import date, timedelta
seed, t, n, kind = A[0], A[1], A[2], A[3]
NAMES = ["database", "backup", "sign_in", "lab_link", "printers", "pharmacy", "bills", "night_staff", "old_records", "sms", "doors", "helpdesk", "training", "network", "power"]
print(t)
for _ in range(t):
    day = date(rng.randint(2021, 2033), rng.choice([1, 3, 6, 12]), rng.randint(1, 28))
    back = lambda k: (day - timedelta(days=k)).isoformat()
    names = rng.sample(NAMES, rng.randint(1, min(n, 15)))
    order = names[:]
    rng.shuffle(order)
    checks, results, waivers = [], [], []
    good = 0.85 if kind in ("good", "chain") else 0.6
    for x in names:
        before = order[:order.index(x)]
        k = rng.randint(0, min(2, len(before)))
        needs = before[-1:] if kind == "chain" and rng.random() < 0.8 else rng.sample(before, k)
        c = {"name": x, "needs": needs, "fresh_days": rng.choice([0, 1, 7, 14, 30]), "may_waive": rng.random() < 0.6}
        checks.append(c)
        for _ in range(rng.choice([0, 1, 1, 2, 3]) if kind != "good" else rng.choice([1, 1, 2])):
            if len(results) < 40:
                age = c["fresh_days"] + rng.choice([0, 1]) if rng.random() < 0.3 else rng.randint(0, max(1, c["fresh_days"]))
                if kind == "again":
                    age = rng.choice([0, 1, 2, 25])
                results.append({"check": x, "day": back(age), "passed": rng.random() < good})
        if rng.random() < (0.7 if kind == "waive" else 0.3) and len(waivers) < 15:
            waivers.append({"check": x, "until": back(rng.choice([-30, -1, 0, 0, 1, 2]))})
    rng.shuffle(results)
    print(json.dumps({"checks": checks, "results": results, "waivers": waivers, "day": day.isoformat()}))
