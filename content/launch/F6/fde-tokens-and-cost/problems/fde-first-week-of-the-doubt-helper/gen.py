import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
from datetime import date, timedelta
seed, t, kind = A[0], A[1], A[2]
print(t)
for _ in range(t):
    first = date(2026, 1, 1) + timedelta(days=rng.randint(0, 1400))
    base = rng.choice([10, 400, 90000, 10 ** 8])
    spent = []
    for i in range(7):
        sun = (first + timedelta(days=i)).weekday() == 6
        spent.append(rng.randint(base, 2 * base) * (3 if sun else 1))
    if rng.random() < 0.1:
        spent = [0] * 7
    off = set()
    for _ in range(rng.randint(0, 3) if kind != "plain" else 0):
        off.add(first + timedelta(days=rng.randint(0, 6)))
    ahead = rng.choice([0, 0, 1, 1, 2, 5]) if kind != "first" else 0
    y, m = first.year, first.month - 1 + ahead
    y, m = y + m // 12, m % 12 + 1
    for _ in range(rng.randint(0, 6) if kind != "plain" else 0):
        d = date(y, m, rng.randint(1, 28))
        if not first <= d < first + timedelta(days=7):
            off.add(d)
    holidays = [d.isoformat() for d in off]
    holidays.sort()
    rng.shuffle(holidays)
    budget = sum(spent) * rng.choice([0, 1, 2, 3, 4, 4, 5, 9])
    if rng.random() < 0.3:
        budget = sum(spent[:rng.randint(1, 7)])
    print(json.dumps({"start": first.isoformat(), "spent": spent, "holidays": holidays, "month": "%d-%02d" % (y, m), "budget": budget}))
