import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import datetime
t, total, kind = A[1], A[2], A[3]
print(t)
left = total
for i in range(t):
    k = left // (t - i)
    if t > 1:
        k = rng.randint(0, min(left, 2 * k))
    left -= k
    print(k)
    base = datetime.date(rng.randint(2020, 2025), rng.randint(1, 12), 1)
    span = {"dense": 70, "sparse": 1000, "ends": 400, "feb": 45}.get(kind, 200)
    if kind == "feb":
        base = datetime.date(rng.choice([2023, 2024, 2025]), 2, 1)
    for _ in range(k):
        d = base + datetime.timedelta(days=rng.randint(0, span))
        if kind == "ends" and rng.randint(0, 1):
            d = datetime.date(d.year, d.month, 1) - datetime.timedelta(days=rng.randint(0, 1))
            d = max(d, datetime.date(2020, 1, 1))
        print(d.isoformat(), rng.choice([0, 1000, rng.randint(0, 50)]))
