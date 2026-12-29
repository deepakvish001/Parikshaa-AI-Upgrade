import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
from datetime import date, timedelta
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
D = timedelta(days=1)
for _ in range(t):
    names = rng.sample(["TC-04", "TC-11", "MC-2", "क्रेन-3", "DX-9"], rng.randint(1, 3))
    long = rng.choice([5, 7, 7, 14, 28])
    start = date(rng.choice([2024, 2026, 2027]), rng.choice([1, 2, 6, 12]), rng.randint(1, 28))
    slips, breaks, far = [], [], start
    ends = {c: start for c in names}
    for i in range(rng.randint(0, n)):
        c = rng.choice(names)
        gap = rng.choice([1, 1, 2]) if kind == "touch" else rng.choice([-4, -2, -1, 0, 1, 1, 2, 5])
        a = max(start, ends[c] + gap * D)
        size = rng.choice([1, 1, 2, 3, 5, 9]) if kind != "nested" else rng.choice([1, 2, 12])
        b = a + (size - 1) * D
        if kind == "nested" and rng.random() < 0.6:
            a = max(start, ends[c] - rng.randint(0, 9) * D)
            b = a + rng.randint(0, 3) * D
        ends[c] = max(ends[c], b)
        slips.append({"crane": c, "from": a, "to": b, "paid": rng.randint(0, 60) * 100000})
        far = max(far, b)
    for i in range(rng.randint(2, 8) if kind == "broken" else rng.randint(0, 3)):
        a = start + rng.randint(-3, max(1, (far - start).days + 2)) * D
        breaks.append({"crane": rng.choice(names), "from": a.isoformat(), "to": (a + rng.choice([0, 0, 1, 2, 4]) * D).isoformat()})
    for s in slips:
        s["to"] = None if s["to"] == far and rng.random() < 0.5 else s["to"].isoformat()
        s["from"] = s["from"].isoformat()
    if rng.random() < 0.7:
        rng.shuffle(slips)
    rates = {}
    for c in names:
        day = rng.randint(2, 90) * 10000
        rates[c] = {"day": day, "long_day": rng.randint(1, day // 10000) * 10000}
    print(json.dumps({"slips": slips, "breakdowns": breaks, "rates": rates, "long": long, "as_of": far.isoformat()}))
