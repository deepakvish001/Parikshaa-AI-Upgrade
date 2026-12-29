import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
from datetime import date, timedelta
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    now = date(2026, 1, 1) + timedelta(days=rng.randint(0, 700))
    keep = {"report": rng.choice([5, 30, 365, 1825]), "note": rng.choice([0, 3, 90]), "photo": rng.choice([10, 400])}
    if rng.random() < 0.3:
        del keep["photo"]
    people = ["LP-%d" % i for i in range(1, 2 + rng.randint(1, 3))]
    records, tops = [], []
    for i in range(rng.randint(0 if n < 10 else n // 2, n)):
        k = rng.choice(["report", "report", "note", "photo", "photo", "consent" if rng.random() < 0.3 else "note"])
        period = keep.get(k, 30)
        if rng.random() < (0.8 if kind in ("limit", "holds") else 0.4):
            age = max(0, period + rng.choice([-1, 0, 1, 1, 2]))
        else:
            age = rng.randint(0, min(3000, 3 * period + 20))
        made = now - timedelta(days=age)
        amended = None
        if rng.random() < (0.5 if kind == "limit" else 0.3):
            amended = made + timedelta(days=rng.randint(0, min(age, rng.choice([1, 5, 3000]))))
        r = {"id": "%s%d" % (k[0].upper(), 100 + i), "kind": k, "patient": rng.choice(people), "made": str(made), "amended": amended and str(amended)}
        if k == "photo" and rng.random() < 0.8:
            r["of"] = rng.choice(tops)["id"] if tops and rng.random() < 0.85 else "R9%02d" % rng.randint(0, 99)
        else:
            tops.append(r)
        records.append(r)
    rng.shuffle(records)
    holds = []
    for i in range(rng.randint(2 if kind == "holds" else 0, 6 if kind == "holds" else 3)):
        near = date.fromisoformat(rng.choice(tops)["made"]) if tops and rng.random() < 0.8 else now - timedelta(days=rng.randint(0, 2000))
        a = near - timedelta(days=rng.choice([0, 0, 1, 40]))
        b = near + timedelta(days=rng.choice([0, 0, 1, 200]))
        if rng.random() < 0.15:
            a = b = near + timedelta(days=1)
        placed = now + timedelta(days=rng.choice([-300, -20, -1, 0, 1]))
        lifted = None if rng.random() < 0.45 else str(max(placed, now + timedelta(days=rng.choice([-5, -1, 0, 0, 1, 30]))))
        holds.append({"case": "case-%d" % rng.randint(1, 4), "patient": rng.choice(people), "from": str(a), "to": str(max(a, b)), "placed": str(placed), "lifted": lifted})
    print(json.dumps({"today": str(now), "keep": keep, "records": records, "holds": holds}))
