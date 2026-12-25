import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import datetime
q, kind = A[1], A[2]
print(q)
for _ in range(q):
    y = rng.randint(1900, 2400)
    if kind == "century":
        y = rng.choice([1900, 2000, 2100, 2096, 2399, 2400, 1999])
    m = rng.randint(1, 12)
    d = rng.randint(1, 28)
    if kind in ("ends", "century"):
        m = rng.choice([1, 2, 2, 3, 4, 12])
        d = rng.choice([28, 29, 30, 31])
    elif kind == "late":
        d = rng.choice([29, 30, 31])
    while True:
        try:
            datetime.date(y, m, d)
            break
        except ValueError:
            d -= 1
    print(datetime.date(y, m, d).isoformat(), rng.choice([1, 2, 3, 6, 12, 24, rng.randint(1, 24)]), rng.randint(1, 12))
