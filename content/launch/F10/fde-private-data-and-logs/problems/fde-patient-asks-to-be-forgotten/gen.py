import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
from datetime import date, timedelta
seed, t, n, kind = A[0], A[1], A[2], A[3]
NAMES = ["booking", "reports", "search", "sms", "billing", "slides", "doctors", "couriers", "archive", "website", "survey", "backup"]
print(t)
for _ in range(t):
    me = "LP-88"
    count = rng.randint(1 if n < 8 else n // 2, n)
    names = rng.sample(NAMES, count)
    copies = []
    for j in range(1, count):
        if kind == "chain" and rng.random() < 0.9:
            copies.append([names[j - 1], names[j]])
        for i in range(j):
            if [names[i], names[j]] not in copies and len(copies) < 30 and rng.random() < (0.1 if kind == "chain" else 1.2 / count):
                copies.append([names[i], names[j]])
    rng.shuffle(copies)
    today = date(2026, 11, 1) + timedelta(days=rng.randint(0, 40))
    pool = []
    for i in range(rng.randint(1, 3 + n)):
        r = rng.random()
        people = [me] if r < 0.55 else [me, "LP-%d" % rng.randint(1, 9)] if r < 0.85 else ["LP-%d" % rng.randint(1, 9)]
        rng.shuffle(people)
        r = rng.random()
        keep = None if r < 0.5 else str(today + timedelta(days=rng.choice([-1, 0, 0, 1, 2, 400] if kind == "law" or r < 0.8 else [-300, 900])))
        pool.append({"id": "X%d" % (i + 1), "people": people, "keep_until": keep})
    stores = []
    for name in names:
        mine = rng.sample(pool, rng.randint(0, min(len(pool), 5)))
        stores.append([name, [dict(r, people=list(r["people"])) for r in mine]])
    rng.shuffle(stores)
    nights = rng.randint(1, 5)
    busy = []
    for k in range(1, nights + 1):
        for name in names:
            if rng.random() < (0.3 if kind in ("busy", "chain") else 0.12) / (1 + count // 6):
                busy.append({"night": k, "store": name, "after": rng.choice([0, 0, 1, 1, 2, 3])})
    print(json.dumps({"patient": me, "today": str(today), "nights": nights, "stores": stores, "copies": copies, "busy": busy}))
