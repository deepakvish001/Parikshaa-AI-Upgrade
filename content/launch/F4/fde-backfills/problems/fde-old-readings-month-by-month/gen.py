import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
from datetime import date, timedelta
seed, t, span, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    y = rng.choice([2004, 2023, 2024, 2025, 2028, 2030])
    a = date(y, rng.randint(1, 12), rng.randint(1, 28))
    n = rng.randint(0, span)
    days = rng.randint(1, 12)
    if kind == "edge":
        a = date(y, rng.choice([1, 2, 2, 3, 12]), 1) + timedelta(days=rng.choice([-3, -2, -1, 0, 26, 27, 28, 29, 30]))
        days = rng.choice([1, 2, 27, 28, 29, 30, 31, 32, 60])
    if kind == "wide":
        days = rng.randint(10, 60)
    if kind == "mix" and rng.random() < 0.15:
        n = -rng.randint(1, 40)
    b = a + timedelta(days=n)
    print(json.dumps({"first": str(a), "last": str(b), "days": days}))
