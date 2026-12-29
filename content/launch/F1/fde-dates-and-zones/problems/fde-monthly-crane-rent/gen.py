import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
import calendar
from datetime import date, timedelta
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    y, m = rng.randint(2000, 2039), rng.randint(1, 12)
    if kind == "feb":
        y, m = rng.choice([2023, 2024, 2026, 2027, 2028]), rng.choice([1, 2, 11, 12])
    longest = calendar.monthrange(y, m)[1]
    d = rng.randint(max(1, longest - 3), longest) if kind in ("ends", "feb") or rng.random() < 0.3 else rng.randint(1, longest)
    start = date(y, m, d)
    months = rng.randint(1, n)
    last = start + timedelta(days=rng.randint(0, months * 30))
    if rng.random() < 0.25:
        yy, mm = divmod(y * 12 + m - 1 + months, 12)
        last = date(yy, mm + 1, min(d, calendar.monthrange(yy, mm + 1)[1])) - timedelta(days=rng.choice([0, 1, 1, 2]))
        last = max(last, start)
    span = max(1, (last - start).days)
    days = {start - timedelta(days=rng.choice([0, 0, 1, 40]))}
    for _ in range(rng.randint(0, 6 if n < 60 else 19)):
        days.add(start + timedelta(days=rng.randint(1, span + 20)))
    rates = [{"from": x.isoformat(), "paise": rng.choice([rng.randint(1, 60), rng.randint(1, 10**10), rng.randint(1, 400) * 100000])} for x in sorted(days)]
    rng.shuffle(rates)
    print(json.dumps({"start": start.isoformat(), "last": last.isoformat(), "rates": rates}))
