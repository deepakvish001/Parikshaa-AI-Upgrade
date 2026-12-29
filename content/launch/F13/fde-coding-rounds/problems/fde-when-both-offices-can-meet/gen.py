import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
from datetime import date, timedelta
seed, t, n, kind = A[0], A[1], A[2], A[3]
DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
OFFSETS = ["+05:30", "+04:00", "-03:30", "+00:00", "+03:00", "-09:30", "+12:45", "-05:00", "+05:45", "-11:30"]


def hm(x):
    return "%02d:%02d" % (x // 60, x % 60)


print(t)
for _ in range(t):
    start = date(2026, rng.randint(1, 12), rng.randint(1, 28))
    days = rng.randint(1, 4 if n < 40 else 14)
    offices = []
    for k in range(2):
        opens = rng.choice([0, 480, 540, 570, 600])
        closes = rng.choice([1020, 1080, 1439, 960])
        if kind == "near" and k == 1:
            o = rng.choice([offices[0]["offset"], "+05:30", "+04:00"])
        else:
            o = rng.choice(OFFSETS[:3] if kind == "near" else OFFSETS)
        busy = []
        for _ in range(rng.randint(0 if n < 40 else n // 2, n)):
            d = start + timedelta(days=rng.randint(-1, days))
            a = rng.randrange(opens // 15, closes // 15) * 15
            length = rng.choice([15, 30, 45, 60, 90] + ([240, 1440, 2000] if kind == "long" and rng.random() < 0.4 else []))
            total = a + length
            e = d + timedelta(days=total // 1440)
            busy.append({"from": d.isoformat() + " " + hm(a), "to": e.isoformat() + " " + hm(total % 1440), "state": rng.choice(["fixed", "fixed", "maybe", "cancelled"])})
            if rng.random() < 0.3 and length >= 45 and len(busy) < 80:
                busy.append({"from": d.isoformat() + " " + hm(a + 5), "to": d.isoformat() + " " + hm(a + 20), "state": "fixed"})
        offices.append({"offset": o, "opens": hm(opens), "closes": hm(closes), "off": sorted(rng.sample(DAYS, rng.choice([0, 1, 1, 2]))), "holidays": [(start + timedelta(days=rng.randint(0, days))).isoformat()] if rng.random() < 0.2 else [], "busy": busy[:80]})
    print(json.dumps({"offices": offices, "first": start.isoformat(), "last": (start + timedelta(days=days - 1)).isoformat(), "need": rng.choice([15, 30, 30, 45, 60, 90, 1, 480])}))
