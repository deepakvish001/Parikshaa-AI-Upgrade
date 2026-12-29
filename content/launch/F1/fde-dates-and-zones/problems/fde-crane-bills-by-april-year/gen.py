import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
import calendar
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    bills = []
    first = rng.choice([1998, 2007, 2024, 2025, rng.randint(1991, 2096)])
    for i in range(rng.randint(0, n)):
        y = rng.randint(1990, 2099) if kind == "wide" else first + rng.randint(0, 2)
        m = rng.choice([1, 3, 4, 12]) if kind == "turn" else rng.randint(1, 12)
        last = calendar.monthrange(y, m)[1]
        d = rng.choice([1, last]) if kind == "turn" or rng.random() < 0.3 else rng.randint(1, last)
        paise = -rng.randint(1, 500000) if rng.random() < 0.15 else rng.randint(1, 10**9 if kind == "wide" else 90000000)
        bills.append({"no": "%s-%04d" % (rng.choice(["PN", "DX", "SG"]), rng.randint(1, 9999)), "date": "%04d-%02d-%02d" % (y, m, d), "paise": paise})
    if rng.random() < 0.3:
        bills.sort(key=lambda b: b["date"])
    print(json.dumps({"bills": bills}))
